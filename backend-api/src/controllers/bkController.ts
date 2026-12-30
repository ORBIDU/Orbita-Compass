import { Request, Response } from 'express';
import { prisma } from '../config/prisma';
import { AuthRequest } from '../middleware/auth';

export const getTeachers = async (req: Request, res: Response) => {
  try {
    const teachers = await prisma.user.findMany({
      where: { role: 'BK_TEACHER' },
      select: {
        id: true,
        name: true,
        email: true,
        avatarUrl: true,
      }
    });

    return res.json({ teachers });
  } catch (error) {
    console.error('getTeachers error:', error);
    return res.status(500).json({ error: 'Failed to fetch BK teachers' });
  }
};

export const createBooking = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });

    const { teacherId, bookingDate, timeSlot, topic, notes } = req.body;

    if (!teacherId || !bookingDate || !timeSlot || !topic) {
      return res.status(400).json({ error: 'Missing required booking fields' });
    }

    const parsedDate = new Date(bookingDate);
    if (Number.isNaN(parsedDate.getTime())) {
      return res.status(400).json({ error: 'Format tanggal booking tidak valid' });
    }

    const teacher = await prisma.user.findUnique({ where: { id: String(teacherId) }, select: { id: true, role: true } });
    if (!teacher || teacher.role !== 'BK_TEACHER') {
      return res.status(400).json({ error: 'Guru BK tidak ditemukan' });
    }

    const booking = await prisma.bkBooking.create({
      data: {
        studentId: req.user.id,
        teacherId: teacher.id,
        bookingDate: parsedDate,
        timeSlot: String(timeSlot).trim(),
        topic: String(topic).trim(),
        notes: typeof notes === 'string' ? notes.trim() : null,
        status: 'PENDING'
      }
    });

    return res.status(201).json({ message: 'Counseling session booked successfully', booking });
  } catch (error) {
    console.error('createBooking error:', error);
    return res.status(500).json({ error: 'Failed to create BK booking' });
  }
};

export const getBookings = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });

    const isTeacher = req.user.role === 'BK_TEACHER';
    const isAdmin = req.user.role === 'ADMIN';

    const where = isAdmin
      ? {}
      : isTeacher
      ? { teacherId: req.user.id }
      : { studentId: req.user.id };

    const bookings = await prisma.bkBooking.findMany({
      where,
      include: {
        student: { select: { id: true, name: true, email: true } },
        teacher: { select: { id: true, name: true, email: true } }
      },
      orderBy: { bookingDate: 'asc' }
    });

    return res.json({ bookings });
  } catch (error) {
    console.error('getBookings error:', error);
    return res.status(500).json({ error: 'Failed to fetch bookings' });
  }
};

// Check Ownership on Update Booking Status (Contract 1.4)
export const updateBookingStatus = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });

    const { id } = req.params;
    const { status, teacherNotes } = req.body; // PENDING, CONFIRMED, COMPLETED, CANCELLED
    const VALID_STATUSES = ['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'];

    if (status && !VALID_STATUSES.includes(String(status))) {
      return res.status(400).json({ error: 'Status booking tidak valid' });
    }

    const booking = await prisma.bkBooking.findUnique({ where: { id } });
    if (!booking) return res.status(404).json({ error: 'Booking not found' });

    const isStudent = req.user.role === 'STUDENT';
    const isTeacher = req.user.role === 'BK_TEACHER' && booking.teacherId === req.user.id;
    const isAdmin = req.user.role === 'ADMIN';
    const isOwnStudentBooking = isStudent && booking.studentId === req.user.id;

    if (!isAdmin && !isTeacher && !isOwnStudentBooking) {
      return res.status(403).json({ error: 'Kamu tidak berhak mengubah booking ini', code: 'FORBIDDEN' });
    }

    // Siswa hanya boleh membatalkan booking miliknya dan tidak boleh mengubah catatan guru.
    if (isOwnStudentBooking) {
      if (teacherNotes !== undefined) {
        return res.status(403).json({ error: 'Siswa tidak berhak mengubah catatan guru BK', code: 'FORBIDDEN' });
      }
      if (status && status !== 'CANCELLED') {
        return res.status(403).json({ error: 'Siswa hanya dapat membatalkan jadwal konseling', code: 'FORBIDDEN' });
      }
    }

    const updateData: any = {};
    if (status) updateData.status = status;
    if ((isTeacher || isAdmin) && teacherNotes !== undefined) updateData.teacherNotes = teacherNotes;

    const updated = await prisma.bkBooking.update({
      where: { id },
      data: updateData
    });

    return res.json({ message: 'Booking status updated successfully', booking: updated });
  } catch (error) {
    console.error('updateBookingStatus error:', error);
    return res.status(500).json({ error: 'Failed to update booking status' });
  }
};

// Check Ownership on Delete Booking (Contract 1.4)
export const deleteBooking = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized', code: 'UNAUTHORIZED' });

    const { id } = req.params;

    const booking = await prisma.bkBooking.findUnique({ where: { id } });
    if (!booking) return res.status(404).json({ error: 'Booking not found' });

    const isOwner = booking.studentId === req.user.id || booking.teacherId === req.user.id || req.user.role === 'ADMIN';
    if (!isOwner) {
      return res.status(403).json({ error: 'Kamu tidak berhak menghapus booking ini', code: 'FORBIDDEN' });
    }

    await prisma.bkBooking.delete({
      where: { id }
    });

    return res.json({ message: 'Booking deleted successfully' });
  } catch (error) {
    console.error('deleteBooking error:', error);
    return res.status(500).json({ error: 'Failed to delete booking' });
  }
};
