import React from "react";


function MFASetup({ qrCode }) {

  return (

    <div>

      <h2>
        Configurar Google Authenticator
      </h2>

      {

        qrCode && (

          <img
            src={qrCode}
            alt="QR Code"
          />

        )

      }

    </div>

  );

}

export default MFASetup;