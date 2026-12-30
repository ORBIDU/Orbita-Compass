import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Check, Landmark, PenLine } from "lucide-react";
import Dialog from "@/components/ui/Dialog";
import { PublicProfileForm } from "@/components/auth/ActivationForms";
import { ROUTES } from "@/config/navigation";
import { AKUN, PASSWORD_DIALOG, PROFIL_HEADER, PROFIL_PUBLIC, SECTIONS } from "@/content/profil";
import { useAuth } from "@/context/AuthContext";
import { buildPublicSections, buildSections } from "@/lib/profil";
import { isPublicAccount } from "@/lib/account";
import { formatDate } from "@/lib/datetime";
import { formatKelas, toDisplayUser } from "@/lib/user";
import { useAsync } from "@/lib/useAsync";
import { GOOGLE_LOGIN_READY, startGoogleLinkRedirect, unlinkGoogleAccount } from "@/services/authService";
import { ApiError } from "@/services/http";
import { changePassword, getProfil, savePublicProfile, setAvatar, setNickname } from "@/services/profileService";
import PageLoader from "@/components/ui/PageLoader";
import DoodleLatar from "@/components/landing/DoodleLatar";
import PortalHero, { HeroNote } from "@/components/portal/PortalHero";
import { PanelError, PanelSkeleton } from "@/components/ui/PanelState";
import IdentityCard from "@/components/profil/IdentityCard";
import AccountCard from "@/components/profil/AccountCard";
import InfoSection from "@/components/profil/InfoSection";
import PasswordDialog from "@/components/profil/PasswordDialog";
import { usePageTitle } from "@/lib/usePageTitle";

/**
 * Profil (/portal/profil), sesuai docs/design/portal/Portal-Profil.dc.html.
 * Data diri diisi pihak kurikulum sekolah dan hanya dibaca; siswa hanya
 * mengubah nama panggilan, foto, dan password (SPEK bagian 11).
 */
export default function ProfilPage() {
  usePageTitle(PROFIL_HEADER.title);
  const { user, refreshUser } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const profil = useAsync(
    () => (user ? getProfil(user) : Promise.reject(new Error("no user"))),
    [user?.id, user?.profile?.nickname, user?.avatarUrl, user?.profile?.grade, user?.profile?.schoolName, user?.profile?.city, user?.googleLinked, user?.hasPassword],
    Boolean(user),
  );
  const [pwOpen, setPwOpen] = useState(false);
  const [pwSaved, setPwSaved] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [dataSaved, setDataSaved] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [googleNotice, setGoogleNotice] = useState<{ tone: "ok" | "error"; text: string } | null>(null);

  useEffect(() => {
    const result = searchParams.get("google");
    if (!result) return;
    const code = searchParams.get("error");
    const next = new URLSearchParams(searchParams);
    next.delete("google");
    next.delete("error");
    setSearchParams(next, { replace: true });
    if (result === "terhubung") {
      setGoogleNotice({ tone: "ok", text: AKUN.googleLinkedSuccess });
      void refreshUser();
    } else {
      setGoogleNotice({
        tone: "error",
        text: code === "email_does_not_match" || code === "email_doesn't_match" ? AKUN.googleEmailMismatch : AKUN.googleLinkError,
      });
    }
  }, [searchParams, setSearchParams, refreshUser]);
  // Akun publik Siap SNBP: data diisi sendiri saat daftar, tanpa data dari sekolah.
  const publicAccount = isPublicAccount(user);
  const city = user?.profile?.city ?? null;
  const sections = useMemo(
    () => (profil.data ? (publicAccount ? buildPublicSections(profil.data, city) : buildSections(profil.data)) : []),
    [profil.data, publicAccount, city],
  );

  if (!user) return <PageLoader />;
  const display = toDisplayUser(user);
  const v = profil.data;

  let body;
  if (profil.loading && !v) body = <PanelSkeleton />;
  else if (profil.error || !v) body = <PanelError onRetry={profil.reload} />;
  else {
    const subtitle = [formatKelas(v.grade), v.schoolName].filter(Boolean).join(" · ");
    body = (
      <div className="grid gap-4 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:items-start lg:gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
        <aside className="flex flex-col gap-4 lg:sticky lg:top-4">
          <IdentityCard
            name={v.name}
            initials={display.initials}
            subtitle={subtitle}
            avatarUrl={v.avatarUrl}
            nickname={v.nickname}
            savedOnServer={v.savedOnServer}
            onSaveNickname={async (nick) => {
              await setNickname(user.id, nick);
              // Sapaan Dashboard dan header membaca data user, jadi ambil ulang.
              await refreshUser();
            }}
            onSaveAvatar={async (dataUrl) => {
              await setAvatar(user.id, dataUrl);
              await refreshUser();
            }}
          />
        </aside>
        <div className="flex min-w-0 flex-col gap-4 lg:gap-5">
          {sections.map((s) => (
            <InfoSection
              key={s.id}
              section={s}
              trailing={
                publicAccount && s.id === "pf-diri" ? (
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => {
                      setDataSaved(false);
                      setEditOpen(true);
                    }}
                    className="flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-2xl bg-gradient-orbit px-4 text-[13px] font-semibold text-white shadow-card hover:brightness-105 sm:whitespace-nowrap"
                  >
                    <PenLine size={16} aria-hidden="true" className="shrink-0" />
                    {PROFIL_PUBLIC.edit}
                  </button>
                ) : undefined
              }
            />
          ))}
          {dataSaved && (
            <p role="status" className="flex items-center gap-1.5 text-[13px] font-semibold text-tint-green-fg">
              <Check size={16} strokeWidth={2.6} aria-hidden="true" />
              {PROFIL_PUBLIC.saved}
            </p>
          )}
          {pwSaved && (
            <p role="status" className="flex items-center gap-2 rounded-xl bg-tint-green-bg px-4 py-3 text-[13px] font-semibold text-tint-green-fg">
              <Check size={16} strokeWidth={2.6} aria-hidden="true" />
              {PASSWORD_DIALOG.success}
            </p>
          )}
          {googleNotice && (
            <p
              role={googleNotice.tone === "error" ? "alert" : "status"}
              className={
                googleNotice.tone === "ok"
                  ? "flex items-center gap-2 rounded-xl bg-tint-green-bg px-4 py-3 text-[13px] font-semibold text-tint-green-fg"
                  : "rounded-xl bg-alert-bg px-4 py-3 text-[13px] font-semibold text-alert-fg"
              }
            >
              {googleNotice.tone === "ok" && <Check size={16} strokeWidth={2.6} aria-hidden="true" />}
              {googleNotice.text}
            </p>
          )}
          <AccountCard
            email={v.email}
            canChangePassword={v.canChangePassword}
            hasPassword={v.hasPassword}
            onChangePassword={() => {
              setPwSaved(false);
              setPwOpen(true);
            }}
            google={
              !USE_MOCK && GOOGLE_LOGIN_READY
                ? {
                    linked: Boolean(v.googleLinked),
                    loading: googleBusy,
                    canUnlink: Boolean(v.hasPassword),
                    onLink: async () => {
                      setGoogleNotice(null);
                      setGoogleBusy(true);
                      try {
                        await startGoogleLinkRedirect();
                      } catch (err) {
                        setGoogleNotice({ tone: "error", text: err instanceof ApiError ? err.message : AKUN.googleLinkError });
                        setGoogleBusy(false);
                      }
                    },
                    onUnlink: async () => {
                      setGoogleNotice(null);
                      setGoogleBusy(true);
                      try {
                        await unlinkGoogleAccount();
                        await refreshUser();
                        setGoogleNotice({ tone: "ok", text: AKUN.googleUnlinkedSuccess });
                      } catch (err) {
                        setGoogleNotice({ tone: "error", text: err instanceof ApiError ? err.message : AKUN.googleLinkError });
                      } finally {
                        setGoogleBusy(false);
                      }
                    },
                  }
                : undefined
            }
            shortcut={publicAccount ? { to: ROUTES.prestasi, title: PROFIL_PUBLIC.shortcutTitle, body: PROFIL_PUBLIC.shortcutBody } : undefined}
          />
          <p className="text-[13px] leading-relaxed text-prose-dim">{publicAccount ? PROFIL_PUBLIC.footer : SECTIONS.footer}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-surface-soft">
      <div className="relative isolate min-h-full">
      <DoodleLatar ubin={6} />
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 px-4 pb-8 pt-4 sm:px-6 lg:gap-[22px] lg:px-10 lg:pb-12 lg:pt-7">
        <PortalHero
          crumbs={[{ label: PROFIL_HEADER.breadcrumbHome, to: ROUTES.portal }]}
          title={PROFIL_HEADER.title}
          description={publicAccount ? PROFIL_PUBLIC.description : PROFIL_HEADER.description}
        >
          <HeroNote
            icon={<Landmark size={19} />}
            aside={!publicAccount && v?.school.updatedAt ? PROFIL_HEADER.updated(formatDate(v.school.updatedAt)) : undefined}
          >
            {publicAccount ? (
              PROFIL_PUBLIC.info
            ) : (
              <>
                {PROFIL_HEADER.infoBefore}
                <strong className="text-white">{PROFIL_HEADER.infoStrong}</strong>
                {PROFIL_HEADER.infoAfter}
              </>
            )}
          </HeroNote>
        </PortalHero>

        {body}
      </div>
      </div>

      {editOpen && (
        <Dialog title={PROFIL_PUBLIC.editTitle} onClose={() => setEditOpen(false)} widthClass="max-w-[440px]">
          <PublicProfileForm
            initial={{ grade: user.profile?.grade || null, schoolName: user.profile?.schoolName || null, city: user.profile?.city || null }}
            submitLabel={PROFIL_PUBLIC.editSubmit}
            onSubmit={async (input) => {
              await savePublicProfile(input);
              await refreshUser();
              setEditOpen(false);
              setDataSaved(true);
            }}
          />
        </Dialog>
      )}

      {pwOpen && (
        <PasswordDialog
          onClose={() => setPwOpen(false)}
          onSubmit={async (current, next) => {
            await changePassword(current, next);
            setPwOpen(false);
            setPwSaved(true);
          }}
        />
      )}
    </div>
  );
}
