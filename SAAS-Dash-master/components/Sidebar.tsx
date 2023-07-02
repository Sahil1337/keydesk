'use client'
export default function Sidebar() {
    return (
        <div className="h-screen bg-gray-800 w-1/5 fixed">
            <div className="flex flex-col justify-center items-center p-5 w-full">
                <div className="text-2xl font-semibold text-white text-center">Dashboard</div>
                <div className="flex flex-col justify-center items-center mt-5 w-full align-middle">
                    <div className="flex flex-row rounded-xl p-2 cursor-pointer hover:bg-gray-600 w-full mt-2 text-gray-400 hover:text-gray-100" onClick={() => window.location.href = "/admin/create"}>
                        <svg fill="white" className="h-8 w-8 m-1" focusable="false" aria-hidden="true" viewBox="0 0 24 24"><path d="M18 13h-5v5c0 .55-.45 1-1 1s-1-.45-1-1v-5H6c-.55 0-1-.45-1-1s.45-1 1-1h5V6c0-.55.45-1 1-1s1 .45 1 1v5h5c.55 0 1 .45 1 1s-.45 1-1 1z"></path></svg>
                        <div className="h-10 text-lg text-center flex items-center">Create Key</div>
                    </div>
                    <div className="flex flex-row rounded-xl p-2 cursor-pointer hover:bg-gray-600 w-full mt-2 text-gray-400 hover:text-gray-100" onClick={() => window.location.href = "/admin/manage"}>
                        <svg fill="white" className="h-8 w-8 m-1" focusable="false" aria-hidden="true" viewBox="0 0 24 24" data-testid="FormatListBulletedRoundedIcon"><path d="M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm0-6c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5 5.5 6.83 5.5 6 4.83 4.5 4 4.5zm0 12c-.83 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5 1.5-.68 1.5-1.5-.67-1.5-1.5-1.5zM8 19h12c.55 0 1-.45 1-1s-.45-1-1-1H8c-.55 0-1 .45-1 1s.45 1 1 1zm0-6h12c.55 0 1-.45 1-1s-.45-1-1-1H8c-.55 0-1 .45-1 1s.45 1 1 1zM7 6c0 .55.45 1 1 1h12c.55 0 1-.45 1-1s-.45-1-1-1H8c-.55 0-1 .45-1 1z"></path></svg>
                        <div className="h-10 text-lg text-center flex items-center">Manage Keys</div>
                    </div>
                </div>
            </div>
        </div>
    )
}