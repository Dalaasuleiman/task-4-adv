import type { ConfirmDeleteModalProps } from "../interfaces";


    const ConfirmDeleteModal = ({show , onHide , onConfirm , isLoading = false}: ConfirmDeleteModalProps) => {
    if (!show) return null;

    return (
        <div
        className="position-fixed top-0 start-0 w-100 h-100 d-flex bg-00 blur z_index justify-content-center align-items-center p-3"
        onClick={onHide}
        >
        <div
            className="w-948 pxy bg-white text-center rounded-4 shadow-lg  "
            onClick={(e) => e.stopPropagation()}
        >
            <p className="fw-semibold fs-22 text-uppercase mb-64 pb-3 text-black"> ARE YOU SURE YOU WANT TO DELETE THE PRODUCT?</p>
            <div className="d-flex justify-content-between px-4  gap-5 flex-wrap">
            <button
                type="button"
                onClick={onConfirm}
                disabled={isLoading}
                className="btn size-btnSave fs-32 text-white fw-medium px-5 py-2 rounded-1 border-0 bg-FE"
            >
                {isLoading ? "Deleting..." : "Yes"}
            </button>
            <button
                type="button"
                onClick={onHide}
                disabled={isLoading}
                className="btn size-btnSave fs-32 text-white fw-medium px-5 py-2 rounded-1 border-0 bg-FE">
                No
            </button>
            </div>
        </div>
        </div>
    );
    };

    export default ConfirmDeleteModal;
