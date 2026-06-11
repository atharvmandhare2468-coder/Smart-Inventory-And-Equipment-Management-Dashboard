import {
    Typography,
    Grid,
    Card,
    CardContent,
    Button
} from "@mui/material";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    LineChart,
    Line,
    ResponsiveContainer
} from "recharts";

import {
    useEffect,
    useState
} from "react";

import {
    getDashboardSummary,
    getEquipmentStatus,
    getBreakdownCauses,
    getDowntimeTrend
} from "../services/dashboardService";

function DashboardPage() {

    const [summary, setSummary] =
        useState({
            total_inventory: 0,
            total_equipment: 0,
            total_breakdowns: 0,
            total_maintenance: 0,
            total_downtime_hours: 0,
            mttr: 0
        });

    const [equipmentStatus, setEquipmentStatus] =
        useState([]);

    const [breakdownCauses, setBreakdownCauses] =
    useState([]);

    const [downtimeTrend, setDowntimeTrend] =
    useState([]);

    useEffect(() => {
    loadSummary();
    loadEquipmentStatus();
    loadBreakdownCauses();
    loadDowntimeTrend();
}, []);

    const loadSummary = async () => {

        try {

            const data =
                await getDashboardSummary();

            setSummary(data);

        } catch (error) {

            console.log(error);
        }
    };

    const loadEquipmentStatus = async () => {

        try {

            const data =
                await getEquipmentStatus();

            console.log(
                "Equipment Status:",
                data
            );

            setEquipmentStatus(data);

        } catch (error) {

            console.log(error);
        }
    };


    const loadBreakdownCauses = async () => {

    try {

        const data =
            await getBreakdownCauses();

        setBreakdownCauses(data);

    } catch (error) {

        console.log(error);
    }

};

    const loadDowntimeTrend = async () => {

    try {

        const data =
            await getDowntimeTrend();

        setDowntimeTrend(data);

    } catch (error) {

        console.log(error);
    }
};

const exportDashboardPDF = () => {

    window.open(
        "http://127.0.0.1:8000/dashboard/export/pdf",
        "_blank"
    );
};


    return (
        <div
            style={{
                padding: "20px"
            }}
        >
            <Typography
    variant="h4"
    gutterBottom
>
    Smart Inventory & Equipment Management Dashboard
</Typography>

<Button
    variant="contained"
    color="error"
    sx={{
        mb: 3
    }}
    onClick={exportDashboardPDF}
>
    Download Dashboard PDF
</Button>

            <Grid
                container
                spacing={3}
                sx={{ mt: 1 }}
            >

                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                    <Card
                        sx={{
                            bgcolor: "#1976d2",
                            color: "white",
                            height: "100%"
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6">
                                Inventory
                            </Typography>

                            <Typography variant="h4">
                                {summary.total_inventory}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                    <Card
                        sx={{
                            bgcolor: "#2e7d32",
                            color: "white",
                            height: "100%"
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6">
                                Equipment
                            </Typography>

                            <Typography variant="h4">
                                {summary.total_equipment}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                    <Card
                        sx={{
                            bgcolor: "#d32f2f",
                            color: "white",
                            height: "100%"
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6">
                                Breakdowns
                            </Typography>

                            <Typography variant="h4">
                                {summary.total_breakdowns}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                    <Card
                        sx={{
                            bgcolor: "#ed6c02",
                            color: "white",
                            height: "100%"
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6">
                                Maintenance
                            </Typography>

                            <Typography variant="h4">
                                {summary.total_maintenance}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                    <Card
                        sx={{
                            bgcolor: "#6a1b9a",
                            color: "white",
                            height: "100%"
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6">
                                Downtime Hours
                            </Typography>

                            <Typography variant="h4">
                                {summary.total_downtime_hours}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                    <Card
                        sx={{
                            bgcolor: "#00897b",
                            color: "white",
                            height: "100%"
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6">
                                MTTR (hrs)
                            </Typography>

                            <Typography variant="h4">
                                {summary.mttr}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

            </Grid>

            <Card sx={{ mt: 4 }}>
                <CardContent>

                    <Typography
                        variant="h5"
                        gutterBottom
                    >
                        Equipment Status Distribution
                    </Typography>

                    

                  <div style={{ width: "100%", height: 350 }}>
    <ResponsiveContainer>
        <PieChart>
            <Pie
                data={equipmentStatus}
                dataKey="value"
                nameKey="name"
                outerRadius={120}
                label
            >
                {equipmentStatus.map((entry, index) => (
                    <Cell
                        key={`cell-${index}`}
                        fill={
                            [
                                "#2e7d32",
                                "#ed6c02",
                                "#d32f2f"
                            ][index % 3]
                        }
                    />
                ))}
            </Pie>

            <Tooltip />
            <Legend />
        </PieChart>
    </ResponsiveContainer>
</div>

                </CardContent>
            </Card>


            <Card sx={{ mt: 4 }}>
    <CardContent>

        <Typography
            variant="h5"
            gutterBottom
        >
            Breakdown Cause Analysis
        </Typography>


        

       <div style={{ width: "100%", height: 350 }}>
    <ResponsiveContainer>
        <BarChart
            data={breakdownCauses}
            layout="vertical"
            margin={{
                top: 20,
                right: 30,
                left: 80,
                bottom: 20
            }}
        >
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis type="number" />

            <YAxis
                type="category"
                dataKey="cause"
                width={140}
            />

            <Tooltip />

            <Legend />

            <Bar
                dataKey="count"
                fill="#d32f2f"
                name="Breakdowns"
                radius={[0, 4, 4, 0]}
            />
        </BarChart>
    </ResponsiveContainer>
</div>

    </CardContent>
</Card>

<Card sx={{ mt: 4 }}>
    <CardContent>

        <Typography
            variant="h5"
            gutterBottom
        >
            Downtime Trend
        </Typography>

        

        <div style={{ width: "100%", height: 350 }}>
    <ResponsiveContainer>
        <LineChart
            data={downtimeTrend}
            margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 20
            }}
        >
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
    dataKey="date"
    interval={0}
    tickMargin={20}
    angle={-20}
    textAnchor="end"
    height={70}
    tickFormatter={(value) => {
        const date = new Date(value);

        return date.toLocaleDateString(
            "en-GB",
            {
                day: "numeric",
                month: "short"
            }
        );
    }}
/>

            <YAxis />

            <Tooltip />

            <Legend />

            <Line
                type="monotone"
                dataKey="hours"
                stroke="#1976d2"
                strokeWidth={3}
                dot={{ r: 6 }}
                activeDot={{ r: 8 }}
                name="Downtime Hours"
            />
        </LineChart>
    </ResponsiveContainer>
</div>
    </CardContent>
</Card>

        </div>
    );
}

export default DashboardPage;


