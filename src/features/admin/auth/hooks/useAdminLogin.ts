import { useEffect, useState, type FormEvent } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { ApiError } from "../../../../api/apiError";
import { getAdminProfile, loginAdmin } from "../../../../api/auth";
import { clearAdminToken } from "../../../../api/authToken";

export function useAdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    // Bersihkan token lama dan cek sesi aktif lewat cookie HttpOnly.
    useEffect(() => {
        let cancelled = false;
        clearAdminToken();

        getAdminProfile({ skipAuth: true })
            .then((res) => {
                if (!cancelled && res?.data) {
                    navigate("/dashboard", { replace: true });
                }
            })
            .catch(() => {
                // Belum login / sesi berakhir: tetap di halaman login.
            });

        return () => {
            cancelled = true;
        };
    }, [navigate]);

    const handleLogin = async (e: FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await loginAdmin(email, password, rememberMe);

            toast.success("Login Berhasil!");
            navigate("/dashboard");
        } catch (error: unknown) {
            if (error instanceof ApiError) {
                if (error.isNetworkError) {
                    toast.error("Gagal terhubung ke server.");
                } else if (error.status === 401 || error.status === 400) {
                    toast.error(error.message || "Email atau kata sandi salah.");
                } else {
                    toast.error(error.message);
                }
            } else if (error instanceof Error) {
                if (error.message === "Failed to fetch" || error.name === "TypeError") {
                    toast.error("Gagal terhubung ke server.");
                } else {
                    toast.error(error.message || "Email atau kata sandi salah.");
                }
            } else {
                toast.error("Terjadi kesalahan saat login.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return {
        email,
        password,
        showPassword,
        rememberMe,
        isLoading,
        setEmail,
        setPassword,
        toggleShowPassword: () => setShowPassword((prev) => !prev),
        toggleRememberMe: () => setRememberMe((prev) => !prev),
        handleLogin,
    };
}
