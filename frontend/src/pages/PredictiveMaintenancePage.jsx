import {
    Box,
    Typography,
    Grid,
    Paper,
    Chip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Alert
} from "@mui/material";

import { useEffect, useState } from "react";

import {
    DataGrid
} from "@mui/x-data-grid";

import {
    getPredictions,
    getEquipmentHistory
} from "../services/aiService";


export default function PredictiveMaintenancePage() {

    const [predictions, setPredictions] = useState([]);

    const [open, setOpen] = useState(false);

const [selectedEquipment, setSelectedEquipment] =
    useState(null);

    const [history, setHistory] = useState({
    maintenance_history: [],
    breakdown_history: []
});

    useEffect(() => {
        fetchPredictions();
    }, []);

    const fetchPredictions = async () => {
        try {
            const data = await getPredictions();

            data.sort(
                (a, b) =>
                    b.risk_score - a.risk_score
            );

            setPredictions(data);

        } catch (error) {
            console.error(error);
        }
    };

    const highRisk = predictions.filter(
        p => p.risk_level === "High"
    ).length;

    const mediumRisk = predictions.filter(
        p => p.risk_level === "Medium"
    ).length;

    const lowRisk = predictions.filter(
        p => p.risk_level === "Low"
    ).length;

    const averageRisk =
        predictions.length > 0
            ? (
                predictions.reduce(
                    (sum, item) =>
                        sum + item.risk_score,
                    0
                ) / predictions.length
            ).toFixed(1)
            : 0;


    const getReasons = () => {

    if (!selectedEquipment) {
        return [];
    }

    const reasons = [];

    if (
        selectedEquipment.breakdown_count >= 3
    ) {
        reasons.push(
            "Frequent breakdowns"
        );
    }

    if (
        selectedEquipment.total_downtime >= 10
    ) {
        reasons.push(
            "High downtime"
        );
    }

    if (
        selectedEquipment.days_since_last_breakdown <= 7
    ) {
        reasons.push(
            "Recent breakdown activity"
        );
    }

    if (
        selectedEquipment.age_days >= 365
    ) {
        reasons.push(
            "Equipment has been operating for a long period"
        );
    }

    return reasons;
};

    const columns = [
        {
            field: "equipment_name",
            headerName: "Equipment",
            flex: 1
        },
        {
            field: "risk_score",
            headerName: "Risk Score (%)",
            flex: 1
        },
        {
            field: "risk_level",
            headerName: "Risk Level",
            flex: 1,
            renderCell: (params) => {

                let color = "success";

                if (
                    params.value === "High"
                ) {
                    color = "error";
                }

                else if (
                    params.value === "Medium"
                ) {
                    color = "warning";
                }

                return (
    <Chip
        label={params.value}
        color={color}
    />
);
            }
        },
        {
            field: "recommendation",
            headerName: "Recommendation",
            flex: 2
        }
    ];

    


    return (
        <Box p={3}>

            <Typography
                variant="h4"
                gutterBottom
            >
                Predictive Maintenance
            </Typography>

            <Grid container spacing={2} mb={3}>

                <Grid size={{ xs: 12, md: 3 }}>
                    <Paper sx={{ p: 2 }}>
                        <Typography>
                            High Risk
                        </Typography>

                        <Typography variant="h4">
                            {highRisk}
                        </Typography>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, md: 3 }}>
                    <Paper sx={{ p: 2 }}>
                        <Typography>
                            Medium Risk
                        </Typography>

                        <Typography variant="h4">
                            {mediumRisk}
                        </Typography>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, md: 3 }}>
                    <Paper sx={{ p: 2 }}>
                        <Typography>
                            Low Risk
                        </Typography>

                        <Typography variant="h4">
                            {lowRisk}
                        </Typography>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, md: 3 }}>
                    <Paper sx={{ p: 2 }}>
                        <Typography>
                            Average Risk
                        </Typography>

                        <Typography variant="h4">
                            {averageRisk}%
                        </Typography>
                    </Paper>
                </Grid>

            </Grid>


            <Paper sx={{ height: 600 }}>

                <DataGrid
    rows={predictions}
    columns={columns}
    getRowId={(row) =>
        row.equipment_id
    }
    pageSizeOptions={[5, 10]}
    onRowClick={async (params) => {

        setSelectedEquipment(
            params.row
        );

        const data =
            await getEquipmentHistory(
                params.row.equipment_id
            );

        setHistory(data);

        setOpen(true);

    }}
/>

            </Paper>


            <Dialog
    open={open}
    onClose={() => setOpen(false)}
    fullWidth
    maxWidth="md"
>

    <DialogTitle>

        {selectedEquipment?.equipment_name}

    </DialogTitle>

    <DialogContent>

    {selectedEquipment && (

        <Box>

            {/* Equipment Details */}

            <Typography
                variant="h6"
                mb={1}
            >
                Equipment Details
            </Typography>

            <ul>

                <li>
                    Equipment ID:
                    {" "}
                    {selectedEquipment.equipment_id}
                </li>

                <li>
                    Department:
                    {" "}
                    {selectedEquipment.department}
                </li>

                <li>
                    Status:
                    {" "}
                    {selectedEquipment.status}
                </li>

                <li>
                    Installation Date:
                    {" "}
                    {selectedEquipment.installation_date}
                </li>

                <li>
                    Location:
                    {" "}
                    {selectedEquipment.location}
                </li>

                <li>
                    Manufacturer:
                    {" "}
                    {selectedEquipment.manufacturer}
                </li>

            </ul>

            {/* AI Prediction */}

            <Typography
                variant="h6"
                mt={3}
                mb={1}
            >
                AI Prediction
            </Typography>

            <Typography mb={1}>
                Risk Score:
                {" "}
                <strong>
                    {selectedEquipment.risk_score}%
                </strong>
            </Typography>

            <Typography mb={1}>
                Risk Level:
                {" "}
                <strong>
                    {selectedEquipment.risk_level}
                </strong>
            </Typography>

            <Typography mb={2}>
                Recommendation:
                {" "}
                {selectedEquipment.recommendation}
            </Typography>

            {/* Feature Details */}

            <Typography
                variant="h6"
                mb={1}
            >
                Feature Details
            </Typography>

            <ul>

                <li>
                    Age:
                    {" "}
                    {selectedEquipment.age_days}
                    {" "}
                    days
                </li>

                <li>
                    Maintenance Count:
                    {" "}
                    {selectedEquipment.maintenance_count}
                </li>

                <li>
                    Breakdown Count:
                    {" "}
                    {selectedEquipment.breakdown_count}
                </li>

                <li>
                    Total Downtime:
                    {" "}
                    {selectedEquipment.total_downtime}
                    {" "}
                    hrs
                </li>

                <li>
                    Average Downtime:
                    {" "}
                    {selectedEquipment.avg_downtime}
                    {" "}
                    hrs
                </li>

                <li>
                    Days Since Last Maintenance:
                    {" "}
                    {selectedEquipment.days_since_last_maintenance}
                </li>

                <li>
                    Days Since Last Breakdown:
                    {" "}
                    {selectedEquipment.days_since_last_breakdown}
                </li>

            </ul>

            {/* AI Explanation */}

            <Typography
                variant="h6"
                mt={3}
                mb={1}
            >
                Why did AI classify this equipment this way?
            </Typography>

            {
                getReasons().map(
                    (reason, index) => (

                        <Alert
                            severity="info"
                            sx={{ mb: 1 }}
                            key={index}
                        >
                            {reason}
                        </Alert>

                    )
                )
            }

            <Typography
    variant="h6"
    mt={3}
    mb={1}
>
    Maintenance History
</Typography>

{
    history.maintenance_history.length > 0
        ? history.maintenance_history.map(
            (item, index) => (

                <Alert
                    severity="success"
                    sx={{ mb: 1 }}
                    key={index}
                >
                    {item.date}
                    {" — "}
                    {item.maintenance_type}
                    {" — "}
                    {item.remarks}
                </Alert>

            )
        )
        : (
            <Typography>
                No maintenance history available.
            </Typography>
        )
}


<Typography
    variant="h6"
    mt={3}
    mb={1}
>
    Breakdown History
</Typography>

{
    history.breakdown_history.length > 0
        ? history.breakdown_history.map(
            (item, index) => (

                <Alert
                    severity="error"
                    sx={{ mb: 1 }}
                    key={index}
                >
                    {item.breakdown_date}
                    {" — "}
                    {item.cause}
                    {" — "}
                    {item.downtime_hours}
                    {" hrs"}
                    {" — "}
                    {item.resolution}
                </Alert>

            )
        )
        : (
            <Typography>
                No breakdown history available.
            </Typography>
        )
}

        </Box>

    )}

</DialogContent>    

    <DialogActions>

        <Button
            onClick={() => setOpen(false)}
        >
            Close
        </Button>

    </DialogActions>

</Dialog>

        </Box>
    );
}