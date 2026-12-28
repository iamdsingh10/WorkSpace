import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

type DashboardLayoutsProps = {
    children: React.ReactNode;
}

export default function DashboardLayouts({ children }: DashboardLayoutsProps){
    return (
        <div className="app-Layout">
            <Sidebar/>
            <main className="main-content">
                <Navbar/>
                <section className="page-content">
                    {children}
                </section>
            </main>
        </div>
    )
}