const AccountSettings=()=>{
  return (
    <div className="flex flex-col h-full bg-gray-100">
      <div className="px-4 pt-6 pb-4 bg-white">
        <h2 className="text-base font-semibold text-gray-900 mb-4">Account Settings</h2>
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="Marry Doe"
              className="w-14 h-14 rounded-full object-cover"
            />
            <span
              className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#6C4EF2" }}
            >
              <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </span>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">Marry Doe</p>
            <p className="text-xs text-gray-500">Marry@Gmail.Com</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 border-t border-dashed border-gray-300">
        <p className="text-xs text-gray-600 leading-relaxed">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>

      <div className="flex-1 border-t border-dashed border-gray-300" />
      <div className="border-t border-dashed border-gray-300 h-1" />
    </div>
  );
}

export default AccountSettings;