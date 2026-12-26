import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const MOCK_OTP_CODE = "123456";

export interface AuthUser {
  id: string;
  fullName: string;
  phone: string;
  isVerified: boolean;
}

export interface PendingVerification {
  phone: string;
  fullName?: string;
  mode: "login" | "register";
}

interface AuthState {
  user: AuthUser | null;
  pendingVerification: PendingVerification | null;
}

interface AuthActions {
  startPhoneAuth: (payload: PendingVerification) => void;
  completeVerification: (otp: string) => { ok: boolean; error?: string };
  logout: () => void;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      pendingVerification: null,

      startPhoneAuth: (payload) =>
        set({
          pendingVerification: {
            phone: payload.phone,
            fullName: payload.fullName,
            mode: payload.mode,
          },
        }),

      completeVerification: (otp) => {
        const pending = get().pendingVerification;
        if (!pending) {
          return {
            ok: false,
            error: "No pending phone verification found. Please start again.",
          };
        }

        if (otp.trim() !== MOCK_OTP_CODE) {
          return {
            ok: false,
            error: `Invalid OTP. Use prototype code ${MOCK_OTP_CODE}.`,
          };
        }

        const displayName =
          pending.fullName?.trim() || `Shopper (${pending.phone.slice(-4)})`;

        set({
          user: {
            id: `guest-auth-${pending.phone}`,
            fullName: displayName,
            phone: pending.phone,
            isVerified: true,
          },
          pendingVerification: null,
        });

        return { ok: true };
      },

      logout: () => set({ user: null, pendingVerification: null }),
    }),
    {
      name: "prototype-auth.store",
      // Kept separate from guest-cart.store so the cart is always preserved across login/logout
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
