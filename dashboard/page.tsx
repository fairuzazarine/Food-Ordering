const DashboardPage = () => {
    return (
      <div className="min-h-screen bg-orange-50 text-gray-800 flex flex-col">
        <main className="flex-1 p-8">
          <section className="mb-12">
            <h2 className="text-3xl font-extrabold mb-6 text-yellow-600">Income</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 bg-orange-200 text-gray-800 rounded-lg shadow-lg">
                <h3 className="text-lg font-medium mb-2">Unit Terpakai</h3>
                <p className="text-sm font-extrabold">15</p>
                <span className="text-sm font-light">+4% from last week</span>
              </div>
              <div className="p-6 bg-orange-200 text-gray-800 rounded-lg shadow-lg">
                <h3 className="text-lg font-medium mb-2">Pendapatan Harian</h3>
                <p className="text-5xl font-extrabold">Rp. 3.550.000</p>
                <span className="text-sm font-light">+10% from last month</span>
              </div>
              <div className="p-6 bg-orange-200 text-gray-800 rounded-lg shadow-lg">
                <h3 className="text-lg font-medium mb-2">Orders</h3>
                <p className="text-5xl font-extrabold">350</p>
                <span className="text-sm font-light">+60% from last month</span>
              </div>
            </div>
          </section>
  
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 bg-orange-200 text-gray-800 rounded-lg shadow-lg">
              <h3 className="text-lg font-medium mb-2">Total Customers</h3>
              <p className="text-5xl font-extrabold">200</p>
              <span className="text-sm font-light">+15% from last week</span>
            </div>
            <div className="p-6 bg-orange-200 text-gray-800 rounded-lg shadow-lg">
              <h3 className="text-lg font-medium mb-2">Retention Rate</h3>
              <p className="text-5xl font-extrabold">20%</p>
              <span className="text-sm font-light">Up from last year</span>
            </div>
          </section>
  
          <section className="mb-12">
            <h2 className="text-3xl font-extrabold mb-6 text-yellow-600">
              Top Performing
            </h2>
            <div className="p-6 bg-orange-200 text-gray-800 rounded-lg shadow-lg">
              <ul>
                <li className="mb-4">
                  <strong>Churros</strong> - 75 pcs
                </li>
                <li className="mb-4">
                  <strong>Mochi</strong> - 80 pcs
                </li>
                <li>
                  <strong>Donat</strong> - 90 pcs
                </li>
              </ul>
            </div>
          </section>
  
          <section className="mb-12">
            <h2 className="text-3xl font-extrabold mb-6 text-yellow-600">
              Notification
            </h2>
            <div className="p-6 bg-orange-200 text-gray-800 rounded-lg shadow-lg">
              <ul>
                <li className="mb-4">...</li>
                <li className="mb-4">...</li>
                <li>Reminder: ...</li>
              </ul>
            </div>
          </section>
        </main>
      </div>
    );
  };
  
  export default DashboardPage;