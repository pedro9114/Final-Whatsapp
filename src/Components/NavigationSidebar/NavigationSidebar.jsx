import { useState } from "react";
import "./NavigationSidebar.css";

export default function NavigationSidebar() {
    const [activeTab, setActiveTab] = useState("chats");

    return (
        <div className="navigation-sidebar">
            <div className="nav-top">
                <button className={`nav-btn ${activeTab === "chats" ? "active" : ""}`} onClick={() => setActiveTab("chats")}>
                    <svg viewBox="0 0 24 24" height="24" width="24" fill="currentColor"><path d="M22 6.67C22 5.19 20.8 4 19.33 4H1.8a1 1 0 0 0-.85 1.53L3 9v8.33C3 18.81 4.2 20 5.67 20h13.66c1.48 0 2.67-1.2 2.67-2.67V6.67ZM7 10a1 1 0 0 1 1-1h9a1 1 0 1 1 0 2H8a1 1 0 0 1-1-1Zm1 3a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2H8Z"></path></svg>
                </button>
                <button className={`nav-btn ${activeTab === "status" ? "active" : ""}`} onClick={() => setActiveTab("status")}>
                    <svg viewBox="0 0 24 24" height="24" width="24" fill="currentColor"><path d="M13.56 3.14c.1-.55.62-.92 1.15-.77a10 10 0 0 1 6.98 12.1.91.91 0 0 1-1.23.6c-.52-.18-.78-.75-.66-1.3a8 8 0 0 0-5.44-9.41c-.53-.17-.9-.68-.8-1.22Zm5.34 14.65c.42.35.48.98.08 1.37a10 10 0 0 1-13.96 0c-.4-.39-.34-1.02.08-1.38a1.11 1.11 0 0 1 1.46.09 8 8 0 0 0 10.88 0c.4-.38 1.03-.44 1.45-.09ZM3.54 15.08c-.52.19-1.1-.08-1.23-.62A10 10 0 0 1 9.29 2.37c.53-.15 1.05.22 1.15.77.1.54-.27 1.05-.8 1.22a8 8 0 0 0-5.44 9.42c.12.54-.14 1.1-.66 1.3Z"></path><path fill="currentColor" fill-rule="evenodd" d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z" clip-rule="evenodd"></path></svg>
                </button>
                <button className={`nav-btn ${activeTab === "channels" ? "active" : ""}`} onClick={() => setActiveTab("channels")}>
                    <svg viewBox="0 0 24 24" height="24" width="24" fill="none"><path fill="currentColor" d="M21.92 10.65a9.99 9.99 0 0 0-8.93-8.6 10 10 0 0 0-9.75 14.67l-1.2 3.95A1 1 0 0 0 3.3 21.9l3.88-1.16a10.01 10.01 0 0 0 14.74-10.1h.01ZM8.06 14.68c.27.4.24.95-.1 1.29a1 1 0 0 1-1.56-.17 6.8 6.8 0 0 1 .09-7.74c.35-.5 1.08-.52 1.51-.1a1 1 0 0 1 .1 1.3 4.75 4.75 0 0 0-.02 5.41l-.02.01Zm4-1.18a1.5 1.5 0 0 1-1.5-1.5 1.5 1.5 0 1 1 3.01 0c0 .83-.67 1.5-1.5 1.5Zm5.47 2.45a.99.99 0 0 1-1.5.09 1 1 0 0 1-.1-1.3 4.79 4.79 0 0 0-.03-5.5c-.29-.41-.27-.96.08-1.32a1 1 0 0 1 1.5.09 6.74 6.74 0 0 1 .05 7.95v-.01Z"></path></svg>
                </button>
                <button className={`nav-btn ${activeTab === "communities" ? "active" : ""}`} onClick={() => setActiveTab("communities")}>
                    <svg viewBox="0 0 24 24" height="24" width="24" fill="currentColor"><path d="M4.76 13.4a7.39 7.39 0 0 0-2.34.27c-.47.13-1 .35-1.44.69a2.3 2.3 0 0 0-.95 1.6c-.04.33-.03 1.06-.02 1.46.02.73.61 1.58 1.33 1.58H4.3a4.58 4.58 0 0 1-.3-1.51c0-.44-.04-1.61.05-2.24a4.48 4.48 0 0 1 .7-1.85ZM19.69 19h2.97c.72 0 1.31-.85 1.33-1.58.01-.4.02-1.13-.02-1.46a2.34 2.34 0 0 0-.95-1.6 4.29 4.29 0 0 0-1.44-.7 7.49 7.49 0 0 0-2.34-.26 4.17 4.17 0 0 1 .7 1.85c.09.63.05 1.8.04 2.24a4.58 4.58 0 0 1-.3 1.51Z"></path><path fill-rule="evenodd" d="M8.53 12.99a12.56 12.56 0 0 1 6.94 0c.43.12.95.3 1.41.58a2.68 2.68 0 0 1 1.3 1.92c.06.44.04 1.44.03 1.94-.03.73-.62 1.57-1.33 1.57H7.12c-.7 0-1.3-.84-1.33-1.57-.01-.5-.03-1.5.03-1.94.02-.2.07-.38.13-.55.23-.65.7-1.08 1.17-1.37.46-.28.98-.46 1.4-.58Zm8.36-3.66a2.66 2.66 0 1 1 5.32 0 2.66 2.66 0 0 1-5.32 0ZM8.44 7.56a3.56 3.56 0 1 1 7.12 0 3.56 3.56 0 0 1-7.12 0ZM1.78 9.33a2.66 2.66 0 1 1 5.32 0 2.66 2.66 0 0 1-5.32 0Z" clip-rule="evenodd"></path></svg>
                </button>
            </div>
            <div className="nav-bottom">
                <button className="nav-btn">
                    <svg viewBox="0 0 24 24" height="24" width="24" fill="currentColor"><path d="M12 1c-1.1 0-2 .9-2 2v1.1c-.7.2-1.3.5-1.9.9l-.8-.8c-.8-.8-2-.8-2.8 0s-.8 2 0 2.8l.8.8c-.4.6-.7 1.2-.9 1.9H3.5c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h1.1c.2.7.5 1.3.9 1.9l-.8.8c-.8.8-.8 2 0 2.8s2 .8 2.8 0l.8-.8c.6.4 1.2.7 1.9.9v1.1c0 1.1.9 2 2 2h2c1.1 0 2-.9 2-2v-1.1c.7-.2 1.3-.5 1.9-.9l.8.8c.8.8 2.8.8 2.8 0s.8-2 0-2.8l-.8-.8c.4-.6.7-1.2.9-1.9h1.1c1.1 0 2-.9 2-2v-2c0-1.1-.9-2-2-2h-1.1c-.2-.7-.5-1.3-.9-1.9l.8-.8c.8-.8.8-2 0-2.8s-2-.8-2.8 0l-.8.8c-.6-.4-1.2-.7-1.9-.9V3c0-1.1-.9-2-2-2h-2zm0 7c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4z"></path></svg>
                </button>
                <div className="nav-user-avatar"></div>
            </div>
        </div>
    );
}