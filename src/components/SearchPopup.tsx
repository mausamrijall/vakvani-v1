"use client";

interface SearchPopupProps {
  open: boolean;
  onClose: () => void;
}

export default function SearchPopup({ open, onClose }: SearchPopupProps) {
  return (
    <div className="search-wrap" style={{ display: open ? "block" : "none" }}>
      <div className="search-inner">
        <i
          className="fas fa-times search-close"
          id="search-close"
          onClick={onClose}
        />
        <div className="search-cell">
          <form
            method="get"
            onSubmit={(e) => {
              e.preventDefault();
              onClose();
            }}
          >
            <div className="search-field-holder">
              <input
                type="search"
                className="main-search-input"
                placeholder="Search..."
                autoFocus={open}
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
