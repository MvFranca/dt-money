interface Transaction {
  title: string
  amount: number
  category: string
  date: string
}

export default function TransactionsTable() {
  const transactions: Transaction[] = [
    {
      title: "Desenvolvimento de site",
      amount: 12000.0,
      category: "Venda",
      date: "13/04/2021",
    },
    {
      title: "Hamburguer",
      amount: -59.0,
      category: "Alimentação",
      date: "10/04/2021",
    },
    {
      title: "Aluguel do apartamento",
      amount: -1200.0,
      category: "Casa",
      date: "27/03/2021",
    },
    {
      title: "Computador",
      amount: 5400.0,
      category: "Venda",
      date: "15/03/2021",
    },
  ]

  return (
    <div className="w-full rounded-lg flex flex-col gap-5">
      <div className="grid grid-cols-4 text-gray-400 px-8">
        <div>Título</div>
        <div className="text-right">Preço</div>
        <div className="text-center">Categoria</div>
        <div className="text-right">Data</div>
      </div>

      <div className="space-y-2">
        {transactions.map((transaction, index) => (
          <div key={index} className="grid grid-cols-4 bg-white rounded-lg px-8 items-center h-16">
            <div className="text-gray-600">{transaction.title}</div>
            <div className={`text-right ${transaction.amount >= 0 ? "text-green-500" : "text-red-500"}`}>
              {transaction.amount >= 0 ? "R$ " : "- R$ "}
              {Math.abs(transaction.amount).toFixed(2).replace(".", ",")}
            </div>
            <div className="text-gray-400 text-center">{transaction.category}</div>
            <div className="text-gray-400 text-right">{transaction.date}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
