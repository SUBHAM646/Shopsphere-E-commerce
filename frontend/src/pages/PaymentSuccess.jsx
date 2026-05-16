import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export default function PaymentSuccess() {

  const [params] = useSearchParams();

  useEffect(() => {

    const txnId = params.get("txnId");

    if (txnId) {

      fetch(
        `http://192.168.0.106:5000/api/payment/confirm/${txnId}`,
        {
          method: "POST",
        }
      );

    }

  }, []);

  return (

    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        background: "white",
      }}
    >

      <h1
        style={{
          color: "green",
          fontSize: "32px",
          fontWeight: "bold",
        }}
      >
        PAYMENT SUCCESSFUL 🎉
      </h1>

      <p
        style={{
          marginTop: "20px",
          fontSize: "18px",
        }}
      >
        QR Scan Working Properly 😎
      </p>

    </div>

  );
}