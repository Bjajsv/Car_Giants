import { useEffect, useRef, useState, useContext } from "react";
import axios from "axios";
import { AdminContext } from '../../context/AdminContext';
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const OldQuoteView = ({ quoteId, onClose }) => {
    const printRef = useRef();
    const overlayRef = useRef();
    const { backendUrl, formatDateTime } = useContext(AdminContext);
    const [quote, setQuote] = useState(null);
    const now = new Date();

    useEffect(() => {
        if (quoteId) {
            axios.get(`${backendUrl}/api/user/get-quote/${quoteId}`).then((res) => {
                setQuote(res.data);
            });
        }
    }, [quoteId]);

    const handleDownloadPDF = async () => {
        if (!printRef.current || !quote) return;

        // Temporarily override styles to avoid oklch() colors issue
        const printElement = printRef.current;

        // Save original styles so we can revert after capture
        const originalColor = printElement.style.color;
        const originalBg = printElement.style.backgroundColor;

        // Override with safe colors
        printElement.style.color = "black";
        printElement.style.backgroundColor = "white";

        try {
            const canvas = await html2canvas(printElement, {
                scale: 2,
                useCORS: true,
            });
            const imgData = canvas.toDataURL("image/png");

            const pdf = new jsPDF("p", "mm", "a4");
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

            pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
            pdf.save(`Quotation_${quote.quotationNumber}.pdf`);
        } catch (err) {
            console.error("PDF generation error:", err);
        } finally {
            // Revert styles
            printElement.style.color = originalColor;
            printElement.style.backgroundColor = originalBg;
        }
    };

    const handleOverlayClick = (e) => {
        if (e.target === overlayRef.current) {
            onClose();
        }
    };

    if (!quote) return <p>Loading...</p>;

    return (
        <div
            ref={overlayRef}
            onClick={handleOverlayClick}
            className="fixed inset-0 bg-transparent flex justify-center items-center z-50"
        >
            <div className="bg-white p-6 rounded-lg w-full max-w-3xl max-h-[95vh] overflow-y-auto relative">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Quotation Preview</h2>
                    <div className="flex space-x-2">
                        <button onClick={handleDownloadPDF} className="bg-blue-600 text-white px-3 py-1 rounded">
                            Download PDF
                        </button>
                        <button className="bg-gray-500 text-white px-3 py-1 rounded" onClick={onClose}>
                            Cancel
                        </button>
                    </div>
                </div>

                <div
                  
                  className="p-4 text-sm bg-white"
                >
                    <div className="text-center mb-4">
                        <img src="/alpha-logo.svg" alt="Logo" className="h-12 mx-auto mb-4" />
                        <h2 className="text-xl font-bold">Alpha Car Giants</h2>
                        <p className="text-md">Alpha Car Giants Garage</p>
                        <p>Ngong Rd</p>
                        <p>0711229429</p>
                    </div>

                    <hr className="my-2" />

                    <div className="flex justify-between text-sm">
                        <div>
                            <p><strong>To:</strong> {quote.client.name} ({quote.client.phone})</p>
                        </div>
                        <div>
                            <p><strong>Date:</strong> {formatDateTime(now)}</p>
                            <p><strong>Quote Number:</strong> #{quote.quotationNumber}</p>
                        </div>
                    </div>

                    <h3 className="text-lg font-bold mt-4 mb-2">QUOTE</h3>

                    <table className="w-full border text-sm">
                        <thead>
                            <tr className="bg-gray-100">
                                <th className="border px-2 py-1">QTY</th>
                                <th className="border px-2 py-1">PARTICULARS</th>
                                <th className="border px-2 py-1">PRICE</th>
                                <th className="border px-2 py-1">TOTAL</th>
                            </tr>
                        </thead>
                        <tbody>
                            {quote.items.map((item, i) => (
                                <tr key={i}>
                                    <td className="border px-2 py-1 text-center">{item.quantity}</td>
                                    <td className="border px-2 py-1">{item.item}</td>
                                    <td className="border px-2 py-1 text-right">{item.unitPrice}</td>
                                    <td className="border px-2 py-1 text-right">{item.subTotal}</td>
                                </tr>
                            ))}
                            <tr>
                                <td colSpan="3" className="border px-2 py-1 text-right font-bold">Subtotal</td>
                                <td className="border px-2 py-1 text-right font-bold">{quote.total}</td>
                            </tr>
                        </tbody>
                    </table>

                    <div className="flex mt-4">
                        <div className="w-[39vw] h-[10vh] flex items-center justify-end px-4 font-bold bg-white border">
                            Grand Total
                        </div>
                        <div className="w-[11vw] h-[10vh] text-right border flex items-center justify-end px-4">
                            <h3 className="text-lg font-bold">KES {quote.total}</h3>
                        </div>
                    </div>

                    <div className="flex flex-col items-center justify-center">
                        <p className="mt-4">You were served by <strong>{quote.user.name}</strong></p>
                        <p className="text-center mt-4 font-semibold">THANK YOU FOR YOUR BUSINESS</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OldQuoteView;
