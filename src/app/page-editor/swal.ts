import Swal from "sweetalert2";

// All page-editor popups, styled to match the editor. Change the colors here.
const base = Swal.mixin({
  background: "#212223",
  color: "#e6e6e6",
  confirmButtonColor: "#0694a2",
  cancelButtonColor: "#3a3b3d",
  heightAuto: false,
});

export const showSuccess = (text: string, title = "Done") =>
  base.fire({ icon: "success", title, text, timer: 2200, timerProgressBar: true });

export const showError = (text: string, title = "Something went wrong") =>
  base.fire({ icon: "error", title, text });

export const showInfo = (text: string, title = "Please note") => base.fire({ icon: "info", title, text });

export async function askConfirm(title: string, text: string, button = "Yes, delete") {
  const result = await base.fire({
    icon: "warning",
    title,
    text,
    showCancelButton: true,
    confirmButtonText: button,
    confirmButtonColor: "#d9534f",
    focusCancel: true,
  });
  return result.isConfirmed;
}