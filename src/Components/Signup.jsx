import { useState } from "react";

const Signup=({onCreate})=>{
  const [isAgency, setIsAgency] = useState(true);
  const fields = [
    { label: "Full Name*", placeholder: "Marry Doe" },
    { label: "Phone number*", placeholder: "Marry Doe" },
    { label: "Email address*", placeholder: "Marry Doe" },
    { label: "Password *", placeholder: "Marry Doe" },
    { label: "Company name", placeholder: "Marry Doe" },
  ];

  return (
    <div className="flex flex-col h-full px-6 pt-10 pb-6 bg-gray-100 justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 leading-tight mb-6">
          Create your<br />PopX account
        </h1>

        <div className="flex flex-col gap-4">
          {fields.map((f) => (
            <div key={f.label} className="relative border border-gray-300 rounded-md bg-white px-3 pt-3 pb-2">
              <label className="absolute -top-2.5 left-3 text-xs font-medium px-1 bg-white" style={{ color: "#6C4EF2" }}>
                {f.label}
              </label>
              <input
                type="text"
                defaultValue={f.placeholder}
                className="w-full text-sm text-gray-700 outline-none bg-transparent"
              />
            </div>
          ))}

          {/* Agency radio */}
          <div className="mt-1">
            <p className="text-sm text-gray-700 mb-2">Are you an Agency?*</p>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="agency"
                  checked={isAgency === true}
                  onChange={() => setIsAgency(true)}
                  className="hidden"
                />
                <span
                  className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                  style={{ borderColor: "#6C4EF2" }}
                >
                  {isAgency && (
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#6C4EF2" }} />
                  )}
                </span>
                <span className="text-sm text-gray-700">Yes</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="agency"
                  checked={isAgency === false}
                  onChange={() => setIsAgency(false)}
                  className="hidden"
                />
                <span
                  className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                  style={{ borderColor: isAgency === false ? "#6C4EF2" : "#9CA3AF" }}
                >
                  {isAgency === false && (
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#6C4EF2" }} />
                  )}
                </span>
                <span className="text-sm text-gray-700">No</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={onCreate}
        className="w-full py-3 rounded-md text-white font-semibold text-sm mt-6"
        style={{ backgroundColor: "#6C4EF2" }}
      >
        Create Account
      </button>
    </div>
  );
}

export default Signup;