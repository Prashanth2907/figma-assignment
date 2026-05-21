export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      {/* HEADER */}
      <header className="h-[70px] bg-white border-b border-gray-200 px-5 flex items-center justify-between">
        <div className="w-[320px]">
          <input
            type="text"
            placeholder="Find Influencers to collaborate with"
            className="w-full h-[42px] border border-gray-300 rounded-md px-4 text-sm outline-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <button className="bg-yellow-400 text-white text-xs font-semibold px-3 py-2 rounded">
            Upgrade
          </button>

          <button className="bg-blue-600 text-white text-xs font-semibold px-4 py-2 rounded">
            + Create Campaign
          </button>

          <div className="w-9 h-9 rounded-full bg-gray-200"></div>
        </div>
      </header>

      {/* MAIN */}
      <div className="max-w-[1400px] mx-auto p-6 flex gap-6">
        {/* LEFT SIDE */}
        <div className="flex-1 bg-white border-[3px] border-green-500 rounded-sm p-8">
          <p className="text-sm text-gray-500 mb-5 cursor-pointer">
            ← Back to plans
          </p>

          <h1 className="text-[38px] font-bold text-gray-900 mb-8">
            Review your details
          </h1>

          <h2 className="text-[24px] font-semibold mb-6">
            Billing Information
          </h2>

          {/* FORM */}
          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className="text-sm text-gray-700 block mb-2">
                Company Name
              </label>

              <input
                type="text"
                placeholder="abhigyan"
                className="w-full h-[50px] border border-gray-300 rounded-md px-4"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700 block mb-2">
                Email
              </label>

              <input
                type="email"
                placeholder="abhigyan.pandey@getreelax.com"
                className="w-full h-[50px] border border-gray-300 rounded-md px-4"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700 block mb-2">
                GST Number <span className="text-gray-400">(Optional)</span>
              </label>

              <input
                type="text"
                placeholder="GST Number"
                className="w-full h-[50px] border border-gray-300 rounded-md px-4"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700 block mb-2">
                PAN Number <span className="text-gray-400">(Optional)</span>
              </label>

              <input
                type="text"
                placeholder="PAN Number"
                className="w-full h-[50px] border border-gray-300 rounded-md px-4"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700 block mb-2">
                Premise/House no.
              </label>

              <input
                type="text"
                placeholder="Premise/House no."
                className="w-full h-[50px] border border-gray-300 rounded-md px-4"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700 block mb-2">
                Street
              </label>

              <input
                type="text"
                placeholder="Street"
                className="w-full h-[50px] border border-gray-300 rounded-md px-4"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700 block mb-2">
                State
              </label>

              <select className="w-full h-[50px] border border-gray-300 rounded-md px-4">
                <option>Select state</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-700 block mb-2">
                City
              </label>

              <select className="w-full h-[50px] border border-gray-300 rounded-md px-4">
                <option>Select city</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-700 block mb-2">
                Country
              </label>

              <input
                type="text"
                placeholder="India"
                className="w-full h-[50px] border border-gray-300 rounded-md px-4"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700 block mb-2">
                Pin Code
              </label>

              <input
                type="text"
                placeholder="Pincode"
                className="w-full h-[50px] border border-gray-300 rounded-md px-4"
              />
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex justify-end gap-4 mt-10">
            <button className="px-8 h-[46px] border border-gray-300 rounded-md font-medium">
              Cancel
            </button>

            <button className="px-8 h-[46px] bg-blue-600 text-white rounded-md font-medium">
              Save Details
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-[380px]">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-[32px] font-bold mb-6">
              Order Summary
            </h2>

            {/* PLAN */}
            <div className="border border-gray-300 rounded-lg p-5">
              <div className="flex justify-between">
                <div>
                  <h3 className="text-[42px] font-bold leading-none">
                    ₹4,999
                  </h3>

                  <p className="text-gray-500 text-sm mt-1">
                    /month
                  </p>

                  <p className="text-gray-500 text-sm mt-4">
                    Includes 5,000 credits/mo.
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-blue-600 text-xs font-bold">
                    SELECTED PLAN
                  </p>

                  <h4 className="text-[26px] font-bold">
                    Startup
                  </h4>
                </div>
              </div>
            </div>

            <button className="w-full h-[46px] border border-blue-500 rounded-full text-blue-600 font-semibold mt-5">
              Upgrade to Growth Plan
            </button>

            {/* WALLET */}
            <div className="border border-gray-200 rounded-lg p-5 mt-5">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-semibold">Wallet Balance</h4>

                  <p className="text-sm text-gray-500">
                    ₹500.00 available
                  </p>
                </div>

                <button className="border border-gray-300 px-4 py-2 rounded-md text-sm font-medium">
                  Apply
                </button>
              </div>
            </div>

            {/* COUPON */}
            <div className="border border-gray-200 rounded-lg p-5 mt-5">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-semibold">Apply Coupon</h4>

                <span>⌄</span>
              </div>

              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  className="flex-1 h-[45px] border border-gray-300 rounded-md px-4"
                />

                <button className="bg-blue-600 text-white px-5 rounded-md">
                  Apply
                </button>
              </div>

              <div className="border border-blue-500 rounded-md p-4 mt-4 flex justify-between">
                <div>
                  <h5 className="font-bold text-sm">WELCOME20</h5>

                  <p className="text-xs text-gray-500">
                    20% off on your first month
                  </p>
                </div>

                <input type="radio" checked readOnly />
              </div>

              <div className="border border-gray-300 rounded-md p-4 mt-3 flex justify-between">
                <div>
                  <h5 className="font-bold text-sm">ANNUAL50</h5>

                  <p className="text-xs text-gray-500">
                    50% off on annual plans
                  </p>
                </div>

                <input type="radio" />
              </div>
            </div>

            {/* TOTAL */}
            <div className="mt-6">
              <div className="flex justify-between text-sm mb-3">
                <p className="text-gray-500">Subtotal</p>
                <p className="font-semibold">₹14,999.00</p>
              </div>

              <div className="flex justify-between text-sm mb-5">
                <p className="text-gray-500">Tax (18% GST)</p>
                <p className="font-semibold">₹1,079.64</p>
              </div>

              <div className="flex justify-between items-center mb-5">
                <h3 className="text-[24px] font-bold">
                  Total due today
                </h3>

                <h2 className="text-[38px] font-bold text-blue-600">
                  16,078.64
                </h2>
              </div>

              <button className="w-full h-[54px] bg-blue-600 text-white rounded-md text-lg font-semibold">
                Proceed to Payment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}