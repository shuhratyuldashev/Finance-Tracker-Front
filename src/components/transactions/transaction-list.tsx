const TransactionList = ({ transactions, deleteTx }: any) => {
  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
      <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
        <h2 className="font-semibold">Recent History</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-zinc-500 border-b border-zinc-100 dark:border-zinc-800/50">
              <th className="px-6 py-3 font-medium">Date</th>
              <th className="px-6 py-3 font-medium">Description</th>
              <th className="px-6 py-3 font-medium text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/50">
            {transactions.map((tr: any) => (
              <tr key={tr._id || tr.id} className="group hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors cursor-pointer">
                <td className="px-6 py-4 text-zinc-500">{new Date(tr.id).toLocaleDateString()}</td>
                <td className="px-6 py-4 font-medium">{tr.description}</td>
                <td className={`px-6 py-4 text-right font-semibold ${tr.type === 'income' ? 'text-lime-600' : 'text-red-600'}`}>
                  {tr.type === 'income' ? '+' : '-'}${tr.amount}
                  <button onClick={() => deleteTx(tr._id)} className="ml-4 opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-red-500 transition-all">✕</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;