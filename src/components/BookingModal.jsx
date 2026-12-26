import { useEffect } from "react";
import BookingForm from "./BookingForm.jsx";
import Pill from "./Pill.jsx";
import Photo from "./Photo.jsx";
import { rs } from "../data/options.js";

export default function BookingModal({ trip, onClose }) {
  useEffect(() => {
    if (!trip) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [trip, onClose]);

  if (!trip) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-head">
          <div className="modal-trip">
            <Photo
              src={trip.image}
              wiki={trip.wiki}
              alt={trip.title}
              width={330}
              className="modal-thumb"
            />
            <div>
              <Pill>
                {trip.days} days · up to {trip.group} travelers
              </Pill>
              <h3 id="booking-modal-title">Book {trip.title}</h3>
              <p className="muted modal-sub">
                {rs(trip.price)} per person
                {trip.includes?.length ? ` · ${trip.includes.join(", ")}` : ""}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close booking popup"
          >
            ✕
          </button>
        </div>

        <BookingForm
          key={trip.id}
          trip={trip.title}
          price={trip.price}
          embedded
          onClose={onClose}
        />
      </div>
    </div>
  );
}
