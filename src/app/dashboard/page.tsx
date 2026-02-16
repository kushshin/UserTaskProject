"use client"
import React, { useState, useEffect } from 'react'
import { MdDashboard } from "react-icons/md";
import { IoSettingsSharp } from "react-icons/io5";
import { IoIosCreate } from "react-icons/io";
import { useAuth } from '@/Context/AuthContext'


interface UserDetails {
  id: number;
  name: string;
  username: string;
  email: string;

  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };

  phone: string;
  website: string;

  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}


function DashBoard() {
  const [users, setUsers] = useState<UserDetails[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);
  // const [theme, setTheme] = useState("light");
  const [activeTab, setActiveTab] = useState("DashBoard")
  const { token,theme,toggleTheme } = useAuth()

  const PAGE_SIZE = 4;

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  const filtered = users
    .filter(
      (u) =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sortAsc
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  const paginated = filtered.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );
  return (
    <div >
      {!token ? <p>Login to access the DashBoard </p> : loading ? <p>loading...</p> :
        (
          <div className='md:flex mx-8  gap-4 my-4 '>
            <div className=' w-full md:w-[250px] bg-base-200 rounded-2xl border-2'>
              <div>
                <ul className='flex flex-wrap justify-center gap-3 md:flex md:flex-col   m-4 p-2 md:m-8  md:gap-y-8 md:justify-start text-[12px] md:text-[15px]'>
                  <li className={`flex items-center   justify-center p-1 md:gap-2 ${activeTab === "DashBoard" ? " rounded-lg bg-[#818147] text-white" : "text-gray-600"
                    }`} onClick={() => setActiveTab("DashBoard")}><MdDashboard /><span >DashBoard</span></li>
                  <li className={`flex items-center   justify-center  p-1 md:gap-2 ${activeTab === "Users" ? "rounded-lg bg-[#818147] text-white" : "text-gray-600"
                    }`} onClick={() => setActiveTab("Users")}><IoIosCreate /><span>Users</span></li>
                  {/* <li className={`flex items-center justify-center  p-1 md:gap-2 ${activeTab === "settings" ? "rounded-lg bg-[#818147] text-white" : "text-gray-600"
                    }`} onClick={() => setActiveTab("settings")}><IoSettingsSharp />Settings<span></span></li> */}
                </ul>
              </div>
            </div>
            <div className=' flex-1  bg-base-100 rounded-2xl ' >
              {/* right */}
              {activeTab === "DashBoard" && <div className=' pt-1  border-2 rounded-2xl'>
                <div className='flex justify-center'>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-6 dark:bg-white rounded shadow">
                      <h3>Total Users</h3>
                      <p className="text-2xl font-bold">{users.length}</p>
                    </div>

                    <div className="p-6 dark:bg-white rounded shadow">
                      <h3>Companies</h3>
                      <p className="text-2xl font-bold">
                        {users.map((u) => u.company.name)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>}

              {activeTab === "Users" &&
                <div className='bg-[#d8d8aa] text-white rounded-2xl  p-4'>
                  <div className="mb-4 flex gap-4">
                    <input
                      placeholder="Search"
                      className="border p-2 rounded"
                      onChange={(e) => setSearch(e.target.value)}
                    />

                    <button
                      onClick={() => setSortAsc(!sortAsc)}
                      className="bg-black text-white px-4 rounded"
                    >
                      Sort {sortAsc ? "Z-A" : "A-Z"}
                    </button>
                  </div>

                  <table className="w-full bg-white rounded shadow">
                    <thead>
                      <tr className="text-left">
                        <th className="p-2">Name</th>
                        <th>Email</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginated.map((user) => (
                        <tr key={user.id} className="border-t">
                          <td className="p-2 text-black">{user.name}</td>
                          <td>{user.email}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="flex gap-2 mt-4">
                    {Array.from({
                      length: Math.ceil(filtered.length / PAGE_SIZE),
                    }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setPage(i + 1)}
                        className="px-3 py-1 border rounded"
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                </div>
              }


              {/* {activeTab === "settings" &&
                // <div>
                //   <button
                //     onClick={toggleTheme}
                //     className="px-4 py-2 bg-black text-white rounded"
                //   >
                //     {theme === "light" ? "🌙 Dark" : "☀️ Light"}
                //   </button>
                // </div>
              } */}

            </div>
          </div>
        )}
    </div>
  )
}

export default DashBoard