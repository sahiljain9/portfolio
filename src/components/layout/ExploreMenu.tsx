import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Grid, X } from "lucide-react";

const links = [
  ["Innovation Lab", "/lab"],
  ["GitHub", "/github"],
  ["Journey", "/journey"],
  ["Certifications", "/certifications"],
  ["Achievements", "/achievements"],
  ["Activities", "/activities"],
  ["Gallery", "/gallery"],
  ["Playground", "/playground"],
  ["Resume", "/resume"],
  ["Contact", "/contact"],
  ["Updates", "/updates"],
];

export default function ExploreMenu() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (open && dialog && !dialog.open) {
      dialog.showModal();
    }

    if (!open && dialog?.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="explore-floating-button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <Grid size={19} />
        <span>Explore More</span>
      </button>

      <dialog
        ref={dialogRef}
        className="explore-dialog"
        aria-labelledby="explore-title"
        onCancel={(event) => {
          event.preventDefault();
          setOpen(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setOpen(false);
          }
        }}
      >
        <div className="explore-content">
          <div className="explore-heading">
            <div>
              <p className="career-eyebrow">Portfolio directory</p>
              <h2 id="explore-title">Explore more.</h2>
            </div>

            <button
              className="explore-close"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <X size={24} />
            </button>
          </div>

          <div className="explore-links">
            {links.map(([label, path], index) => (
              <Link
                key={path}
                to={path}
                onClick={() => setOpen(false)}
                aria-current={location.pathname === path ? "page" : undefined}
                className={
                  location.pathname === path ? "active" : ""
                }
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
