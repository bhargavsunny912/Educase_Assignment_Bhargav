const Welcome=({onLogin,onCreateAccount})=>{
  return (
    <div className="flex flex-col justify-end h-full px-6 pb-10 bg-gray-100">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to PopX</h1>
        <p className="text-gray-500 text-sm leading-relaxed">
          Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
        </p>
      </div>
      <div className="flex flex-col gap-3">
        <button
          onClick={onCreateAccount}
          className="w-full py-3 rounded-md text-white font-semibold text-sm"
          style={{ backgroundColor: "#6C4EF2" }}
        >
          Create Account
        </button>
        <button
          onClick={onLogin}
          className="w-full py-3 rounded-md text-gray-800 font-semibold text-sm"
          style={{ backgroundColor: "#D4C5F9" }}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Welcome;