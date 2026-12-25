export default function LoadingButton({
  children,
  loading = false,
  disabled = false,
  onClick,
  type = "button",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading || disabled}
      style={{
        ...styles.button,
        opacity: loading || disabled ? 0.7 : 1,
        cursor: loading || disabled ? "not-allowed" : "pointer",
      }}
    >
      {loading ? (
        <>
          <span style={styles.spinner}></span>
          অপেক্ষা করুন...
        </>
      ) : (
        children
      )}

      <style>
        {`
          @keyframes buttonSpin {
            to {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
    </button>
  );
}

const styles = {
  button: {
    width: "100%",
    padding: "13px 20px",
    background: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "9px",
    fontSize: "16px",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
  },
  spinner: {
    width: "17px",
    height: "17px",
    border: "3px solid #bfdbfe",
    borderTop: "3px solid #ffffff",
    borderRadius: "50%",
    animation: "buttonSpin 0.7s linear infinite",
  },
};
