export default function Loader({ message = "লোড হচ্ছে..." }) {
  return (
    <div style={styles.container}>
      <div style={styles.spinner}></div>
      <p>{message}</p>

      <style>
        {`
          @keyframes spin {
            to {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "200px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "15px",
    color: "#475569",
    fontSize: "15px",
  },
  spinner: {
    width: "40px",
    height: "40px",
    border: "4px solid #dbeafe",
    borderTop: "4px solid #2563eb",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  },
};
