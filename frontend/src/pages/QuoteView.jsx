import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { PDFDownloadLink } from "@react-pdf/renderer";
import QuoteDocument from "./QuoteDocument";
import { ClientContext } from "../context/ClientContext";

const QuoteView = ({ quoteId, onClose }) => {
    const { backendUrl, formatDateTime } = useContext(ClientContext);
    const [quote, setQuote] = useState(null);
    const now = new Date();

    useEffect(() => {
        if (quoteId) {
            axios.get(`${backendUrl}/api/user/get-quote/${quoteId}`).then((res) => {
                setQuote(res.data);
            });
        }
    }, [quoteId, backendUrl]);

    if (!quote) return <p>Loading...</p>;

    return (
        <div
            className="fixed inset-0 bg-transparent flex justify-center items-center z-50"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="bg-white p-6 rounded-lg w-full max-w-3xl max-h-[95vh] overflow-y-auto relative">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Quotation Preview</h2>
                    <div className="flex space-x-2">
                        <PDFDownloadLink
                            document={<QuoteDocument quote={quote} formatDateTime={formatDateTime} />}
                            fileName={`Quotation_${quote.quotationNumber}.pdf`}
                            className="bg-blue-600 text-white px-3 py-1 rounded flex items-center justify-center"
                        >
                            {({ loading }) => (loading ? "Preparing PDF..." : "Download PDF")}
                        </PDFDownloadLink>
                        <button
                            className="bg-gray-500 text-white px-3 py-1 rounded"
                            onClick={onClose}
                        >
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

export default QuoteView;
