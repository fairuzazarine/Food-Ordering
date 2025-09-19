const TransaksiPage = () => {
    const transactions = [
        { id: "TRX001", preOrderId: "BK001", customer: "Mrs. Chika", menu: "Brownies", date: "2025-01-22", status: "Completed", amount: "$15" },
        { id: "TRX002", preOrderId: "BK002", customer: "Mr. Angga", menu: "Cookies", date: "2025-01-22", status: "Pending", amount: "$10" },
        { id: "TRX003", preOrderId: "BK003", customer: "Mrs. Sheila", menu: "Donat", date: "2025-01-22", status: "Completed", amount: "$8" },
        { id: "TRX004", preOrderId: "BK004", customer: "Mr. Yunanda", menu: "Mochi", date: "2025-01-22", status: "Failed", amount: "$12" },
        { id: "TRX005", preOrderId: "BK005", customer: "Mrs. Shafa", menu: "Terbul", date: "2025-01-22", status: "Completed", amount: "$14" },
    ];

    const getStatusClass = (status: string) => { 
        switch (status) {
            case "Completed": return "bg-green-200 text-green-600";
            case "Pending": return "bg-yellow-200 text-yellow-600";
            case "Failed": return "bg-red-200 text-red-600";
            default: return "bg-gray-200 text-gray-600";
        }
    };

    return (
        <section className="mt-8">
            <h2 className="text-3xl font-extrabold mb-6 text-orange-900">Transaction History</h2>
            <div className="overflow-x-auto">
                <table className="table-auto w-full bg-white shadow-md rounded-lg">
                    <thead className="bg-gray-100 text-blue-400 uppercase text-sm leading-normal">
                        <tr>
                            <th className="text-orange-900 py-3 px-6 text-left">Transaction ID</th>
                            <th className="text-orange-900 py-3 px-6 text-left">Pre Order ID</th>
                            <th className="text-orange-900 py-3 px-6 text-left">Customer Name</th>
                            <th className="text-orange-900 py-3 px-6 text-left">Menu</th>
                            <th className="text-orange-900 py-3 px-6 text-center">Date</th>
                            <th className="text-orange-900 py-3 px-6 text-center">Amount</th>
                            <th className="text-orange-900 py-3 px-6 text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-700 text-sm font-light">
                        {transactions.map((trx) => (
                            <tr key={trx.id} className="border-b border-gray-200 hover:bg-gray-100">
                                <td className="py-3 px-6 text-left">{trx.id}</td>
                                <td className="py-3 px-6 text-left">{trx.preOrderId}</td>
                                <td className="py-3 px-6 text-left">{trx.customer}</td>
                                <td className="py-3 px-6 text-left">{trx.menu}</td>
                                <td className="py-3 px-6 text-center">{trx.date}</td>
                                <td className="py-3 px-6 text-center">{trx.amount}</td>
                                <td className="py-3 px-6 text-center">
                                    <span className={`py-1 px-3 rounded-full text-xs ${getStatusClass(trx.status)}`}>
                                        {trx.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default TransaksiPage;
