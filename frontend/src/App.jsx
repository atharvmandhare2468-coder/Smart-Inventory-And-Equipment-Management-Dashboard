import { useState } from "react";

import {
    Box,
    Button,
    Typography
} from "@mui/material";

import InventoryPage from "./pages/InventoryPage";
import EquipmentPage from "./pages/EquipmentPage";
import BreakdownPage from "./pages/BreakdownPage";
import MaintenancePage from "./pages/MaintenancePage";
import DashboardPage from "./pages/DashboardPage";
import PredictiveMaintenancePage from "./pages/PredictiveMaintenancePage";

function App() {

    const [selectedPage, setSelectedPage] =
    useState("dashboard");

    const renderPage = () => {

        switch (selectedPage) {

            case "dashboard":
    return <DashboardPage />;

            case "inventory":
                return <InventoryPage />;

            case "equipment":
                return <EquipmentPage />;

            case "breakdown":
                return <BreakdownPage />;

            case "maintenance":
                return <MaintenancePage />;

            case "predictive":
                return <PredictiveMaintenancePage />;

            default:
                return <InventoryPage />;
        }
    };

    return (
        <Box
            sx={{
                display: "flex",
                minHeight: "100vh"
            }}
        >

            {/* Sidebar */}
            <Box
                sx={{
                    width: 280,
                    bgcolor: "#1976d2",
                    color: "white",
                    p: 2
                }}
            >

                <Typography
                    variant="h5"
                    gutterBottom
                    sx={{
                        mb: 3,
                        fontWeight: "bold"
                    }}
                >
                    Smart Dashboard
                </Typography>


                <Button
    fullWidth
    sx={{
        color: "white",
        mb: 1,
        justifyContent: "flex-start",
        whiteSpace: "nowrap"
    }}
    onClick={() =>
        setSelectedPage("dashboard")
    }
>
    🏠 Dashboard
</Button>

                <Button
                    fullWidth
                    sx={{
                        color: "white",
                        mb: 1,
                        justifyContent: "flex-start",
                        whiteSpace: "nowrap"
                    }}
                    onClick={() =>
                        setSelectedPage("inventory")
                    }
                >
                    📦 Inventory
                </Button>

                <Button
                    fullWidth
                    sx={{
                        color: "white",
                        mb: 1,
                        justifyContent: "flex-start",
                        whiteSpace: "nowrap"
                    }}
                    onClick={() =>
                        setSelectedPage("equipment")
                    }
                >
                    ⚙️ Equipment
                </Button>

                <Button
                    fullWidth
                    sx={{
                        color: "white",
                        mb: 1,
                        justifyContent: "flex-start",
                        whiteSpace: "nowrap"
                    }}
                    onClick={() =>
                        setSelectedPage("breakdown")
                    }
                >
                    🚨 Breakdowns
                </Button>

                <Button
                    fullWidth
                    sx={{
                        color: "white",
                        justifyContent: "flex-start",
                        whiteSpace: "nowrap"
                    }}
                    onClick={() =>
                        setSelectedPage("maintenance")
                    }
                >
                    🛠️ Maintenance
                </Button>

                <Button
    fullWidth
    sx={{
        color: "white",
        mb: 1,
        justifyContent: "flex-start",
        whiteSpace: "nowrap"
    }}
    onClick={() =>
        setSelectedPage("predictive")
    }
>
    🤖 Predictive Maintenance
</Button>

            </Box>

            {/* Main Content */}
            <Box
                sx={{
                    flexGrow: 1,
                    bgcolor: "#f5f5f5",
                    overflow: "auto"
                }}
            >
                {renderPage()}
            </Box>

        </Box>
    );
}

export default App;