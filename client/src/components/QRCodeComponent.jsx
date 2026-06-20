import QRCode from 'react-qr-code';

const QRCodeComponent = ({ value, title = 'Scan QR Code', size = 200 }) => {
  return (
    <div className="flex flex-col items-center justify-center p-4 bg-white rounded-lg shadow-md border border-gray-100 max-w-fit mx-auto">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
      <div className="p-2 bg-white rounded-md border-2 border-gray-100">
        <QRCode
          value={value}
          size={size}
          style={{ height: "auto", maxWidth: "100%", width: "100%" }}
          viewBox={`0 0 256 256`}
        />
      </div>
      <p className="text-sm text-gray-500 mt-3 text-center">
        Point your camera at the QR code to scan it.
      </p>
    </div>
  );
};

export default QRCodeComponent;
