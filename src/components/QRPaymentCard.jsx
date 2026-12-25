import { QrCode, Download, Copy } from "lucide-react";

export default function QRPaymentCard({
  qrImage,
  accountName = "BanglaPay",
  accountNumber,
  onDownload,
}) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        String(accountNumber || "")
      );
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <QrCode size={23} color="#2563eb" />
        <h3>QR Payment</h3>
      </div>

      <div style={styles.qrContainer}>
        {qrImage ? (
          <img
            src={qrImage}
            alt="Payment QR Code"
            style={styles.qrImage}
          />
        ) : (
          <div style={styles.placeholder}>
            <QrCode size={65} color="#94a3b8" />
            <p>QR Code পাওয়া যায়নি</p>
          </div>
        )}
      </div>

      <h4 style={styles.name}>{accountName}</h4>

      {accountNumber && (
        <div style={styles.account}>
          <span>{accountNumber}</span>

          <button
            type="button"
            onClick={handleCopy}
            style={styles.copyButton}
          >
            <Copy size={16} />
          </button>
        </div>
      )}

      {onDownload && (
        <button
          type="button"
          onClick={onDownload}
          style={styles.downloadButton}
        >
          <Download size={17} />
          QR Download
        </button>
      )}
    </div>
  );
}

const styles = {
  card: {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "15px",
    padding: "22px",
    textAlign: "center",
    maxWidth: "350px",
    margin: "0 auto",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
  },
  qrContainer: {
    width: "210px",
    height: "210px",
    margin: "20px auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f8fafc",
    borderRadius: "10px",
  },
  qrImage: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },
  placeholder: {
    color: "#64748b",
  },
  name: {
    color: "#1e293b",
    fontSize: "17px",
  },
  account: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    color: "#475569",
  },
  copyButton: {
    border: "none",
    background: "#eff6ff",
    color: "#2563eb",
    padding: "8px",
    borderRadius: "7px",
    cursor: "pointer",
  },
  downloadButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    width: "100%",
    marginTop: "18px",
    padding: "12px",
    background: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "9px",
    cursor: "pointer",
  },
};
