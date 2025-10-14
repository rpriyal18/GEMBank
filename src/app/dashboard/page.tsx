
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const StatCard = ({ title, value, change }) => (
    <Card>
        <CardHeader>
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
            <p className="text-xs text-muted-foreground">{change}</p>
        </CardContent>
    </Card>
);

const TransactionRow = ({ description, type, status, date, amount }) => (
    <div className="flex items-center justify-between py-2 border-b">
        <div className="font-medium">{description}</div>
        <div>{type}</div>
        <div>
            <span
                className={`px-2 py-1 text-xs font-semibold rounded-full ${status === "Completed"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}>
                {status}
            </span>
        </div>
        <div>{date}</div>
        <div className={`font-medium ${amount.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
            {amount}
        </div>
    </div>
);

export default function DashboardPage() {
    return (
        <div className="flex h-screen bg-background">
            <aside className="w-64 bg-gray-50 border-r">
                <div className="p-4">
                    <h2 className="text-xl font-bold">GEMBank</h2>
                </div>
                <nav className="px-2">
                    {[
                        "Dashboard",
                        "Payments",
                        "Digital Gold",
                        "Invoices",
                        "Accounts",
                        "Daily Ledger",
                        "Admin",
                    ].map((item) => (
                        <Button
                            key={item}
                            variant={item === "Dashboard" ? "secondary" : "ghost"}
                            className="w-full justify-start my-1">
                            {item}
                        </Button>
                    ))}
                </nav>
            </aside>

            <main className="flex-1 p-8">
                <header className="flex items-center justify-between mb-8">
                    <h1 className="text-3xl font-bold">My Dashboard</h1>
                    <div className="flex items-center gap-4">
                        <input
                            type="search"
                            placeholder="Search..."
                            className="px-4 py-2 border rounded-full"
                        />
                        <Button variant="outline" size="icon">
                            <span className="material-icons">notifications</span>
                        </Button>
                        <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        title="Account Balance"
                        value="₹1,25,430.50"
                        change="+10.2% from last month"
                    />
                    <StatCard
                        title="Digital Gold"
                        value="5.250 g"
                        change="Current Value: ₹31,500.00"
                    />
                    <StatCard
                        title="Today's Sales"
                        value="₹22,150.00"
                        change="+15% from yesterday"
                    />
                    <div className="flex flex-col gap-2">
                        <h3 className="text-sm font-medium">Quick Actions</h3>
                        <Button>New Payment</Button>
                        <Button variant="outline">Buy Gold</Button>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold">Recent Transactions</h2>
                        <Button variant="link">View All</Button>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                        An overview of your recent financial activity.
                    </p>

                    <div className="grid grid-cols-5 text-sm font-medium text-muted-foreground mb-2">
                        <div>Description</div>
                        <div>Type</div>
                        <div>Status</div>
                        <div>Date</div>
                        <div className="text-right">Amount</div>
                    </div>

                    <TransactionRow
                        description="UPI from Customer A"
                        type="Credit"
                        status="Completed"
                        date="2023-10-26"
                        amount="+₹15,000"
                    />
                    <TransactionRow
                        description="Purchase of 1g Gold"
                        type="Debit"
                        status="Completed"
                        date="2023-10-26"
                        amount="-₹6,000"
                    />
                </div>
            </main>
        </div>
    );
}
