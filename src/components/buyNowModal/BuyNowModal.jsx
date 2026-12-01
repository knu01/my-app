/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";

const BuyNowModal = ({ addressInfo, setAddressInfo, buyNowFunction }) => {
    const [open, setOpen] = useState(false);
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (open && !dialog.open) {
            dialog.showModal();
        } else if (!open && dialog.open) {
            dialog.close();
        }
    }, [open]);

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                className="btn-gold w-full"
            >
                Buy now
            </button>
            <dialog
                ref={dialogRef}
                onClose={() => setOpen(false)}
                onCancel={() => setOpen(false)}
                onClick={(event) => {
                    if (event.target === event.currentTarget) setOpen(false);
                }}
                aria-label="Enter delivery details"
                className="w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-smoke bg-coal p-6 text-ivory shadow-xl backdrop:bg-black/70"
            >
                <div className="mb-3">
                    <label className="sr-only" htmlFor="checkout-name">Name</label>
                    <input
                        id="checkout-name"
                        type="text"
                        name="name"
                        value={addressInfo.name}
                        onChange={(e) => {
                            setAddressInfo({
                                ...addressInfo,
                                name: e.target.value
                            })
                        }}
                        placeholder="Enter your name"
                        className="field"
                    />
                </div>
                <div className="mb-3">
                    <label className="sr-only" htmlFor="checkout-address">Address</label>
                    <input
                        id="checkout-address"
                        type="text"
                        name="address"
                        value={addressInfo.address}
                        onChange={(e) => {
                            setAddressInfo({
                                ...addressInfo,
                                address: e.target.value
                            })
                        }}
                        placeholder="Enter your address"
                        className="field"
                    />
                </div>
                <div className="mb-3">
                    <label className="sr-only" htmlFor="checkout-pincode">Pincode</label>
                    <input
                        id="checkout-pincode"
                        type="number"
                        name="pincode"
                        value={addressInfo.pincode}
                        onChange={(e) => {
                            setAddressInfo({
                                ...addressInfo,
                                pincode: e.target.value
                            })
                        }}
                        placeholder="Enter your pincode"
                        className="field"
                    />
                </div>
                <div className="mb-3">
                    <label className="sr-only" htmlFor="checkout-mobile">Mobile number</label>
                    <input
                        id="checkout-mobile"
                        type="text"
                        name="mobileNumber"
                        value={addressInfo.mobileNumber}
                        onChange={(e) => {
                            setAddressInfo({
                                ...addressInfo,
                                mobileNumber: e.target.value
                            })
                        }}
                        placeholder="Enter your mobile number"
                        className="field"
                    />
                </div>
                <div className="flex gap-3">
                    <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="btn-ghost w-full"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setOpen(false);
                            buyNowFunction();
                        }}
                        className="btn-gold w-full"
                    >
                        Buy now
                    </button>
                </div>
            </dialog>
        </>
    );
}

export default BuyNowModal;
