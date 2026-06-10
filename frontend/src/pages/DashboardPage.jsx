import {
    Typography,
    Grid,
    Card,
    CardContent
} from "@mui/material";

function DashboardPage() {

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

            <Grid
                container
                spacing={3}
                sx={{ mt: 1 }}
            >

                <Grid size={{ xs: 12, md: 2.4 }}>
                    <Card
                        sx={{
                            bgcolor: "#1976d2",
                            color: "white"
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6">
                                Total Inventory
                            </Typography>

                            <Typography variant="h4">
                                --
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 2.4 }}>
                    <Card
                        sx={{
                            bgcolor: "#2e7d32",
                            color: "white"
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6">
                                Total Equipment
                            </Typography>

                            <Typography variant="h4">
                                --
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 2.4 }}>
                    <Card
                        sx={{
                            bgcolor: "#d32f2f",
                            color: "white"
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6">
                                Total Breakdowns
                            </Typography>

                            <Typography variant="h4">
                                --
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 2.4 }}>
                    <Card
                        sx={{
                            bgcolor: "#ed6c02",
                            color: "white"
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6">
                                Total Maintenance
                            </Typography>

                            <Typography variant="h4">
                                --
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 2.4 }}>
                    <Card
                        sx={{
                            bgcolor: "#6a1b9a",
                            color: "white"
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6">
                                Downtime Hours
                            </Typography>

                            <Typography variant="h4">
                                --
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

            </Grid>

        </div>
    );
}

export default DashboardPage;