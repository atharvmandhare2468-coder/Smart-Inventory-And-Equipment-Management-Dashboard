import {
    Typography,
    Paper,
    Grid,
    Card,
    CardContent,
    TextField,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Snackbar,
    Alert
} from "@mui/material";

import {
    useEffect,
    useState
} from "react";

import {
    getBreakdowns,
    createBreakdown,
    updateBreakdown,
    deleteBreakdown,
    importBreakdown,
    exportBreakdown
} from "../services/breakdownService";


function BreakdownPage() {



    const [items, setItems] =
        useState([]);

    const [editingId, setEditingId] =
    useState(null);

    const [searchTerm, setSearchTerm] =
    useState("");

    const [selectedFile, setSelectedFile] =
    useState(null);

const [snackbar, setSnackbar] =
    useState({
        open: false,
        message: "",
        severity: "success"
    });

    const [formData, setFormData] =
        useState({
            equipment_id: "",
            breakdown_date: "",
            cause: "",
            downtime_hours: "",
            resolution: ""
        });

    useEffect(() => {
        loadBreakdowns();
    }, []);

    const loadBreakdowns = async () => {

        try {

            const data =
                await getBreakdowns();

            setItems(data);

        } catch (error) {

            console.log(error);
        }
    };


    const handleAdd = async () => {

    try {

        if (editingId) {

            await updateBreakdown(
                editingId,
                formData
            );

            setEditingId(null);

        } else {

            await createBreakdown(
                formData
            );
        }

        await loadBreakdowns(); 

        setFormData({
            equipment_id: "",
            breakdown_date: "",
            cause: "",
            downtime_hours: "",
            resolution: ""
        });

    } catch (error) {

        console.log(error);
    }
};


const handleEdit = (item) => {

    setEditingId(item.id);

    setFormData({
        equipment_id:
            item.equipment_id,

        breakdown_date:
            item.breakdown_date,

        cause:
            item.cause,

        downtime_hours:
            item.downtime_hours,

        resolution:
            item.resolution
    });
};


const handleDelete = async (id) => {

    const confirmDelete =
        window.confirm(
            "Delete this breakdown?"
        );

    if (!confirmDelete) {
        return;
    }

    try {

        await deleteBreakdown(id);

        loadBreakdowns();

    } catch (error) {

        console.log(error);
    }
};
    const totalBreakdowns =
        items.length;

    const totalDowntime =
        items.reduce(
            (sum, item) =>
                sum +
                Number(
                    item.downtime_hours
                ),
            0
        );

    const equipmentAffected =
        new Set(
            items.map(
                (item) =>
                    item.equipment_id
            )
        ).size;

    
        const filteredItems =
    items.filter((item) =>
        item.cause
            ?.toLowerCase()
            .includes(
                searchTerm.toLowerCase()
            )
    );

    const handleImport = async () => {

    if (!selectedFile) {

        setSnackbar({
            open: true,
            message: "Please select a file.",
            severity: "error"
        });

        return;
    }

    try {

        const result =
            await importBreakdown(selectedFile);

        setSnackbar({
            open: true,
            message:
                `Imported ${result.rows_imported} records. ` +
                `Skipped ${result.duplicates_skipped} duplicates.`,
            severity: "success"
        });

        setSelectedFile(null);

        loadBreakdowns();

    } catch (error) {

        console.log(error);

        setSnackbar({
            open: true,
            message:
                error.response?.data?.detail ||
                "Import failed",
            severity: "error"
        });
    }
};

const handleExport = () => {

    window.open(
        "http://127.0.0.1:8000/breakdown/export/excel",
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
                Breakdown Management
            </Typography>

            <Grid
    container
    spacing={3}
    sx={{
        mt: 1
    }}
>

    <Grid size={{ xs: 12, md: 4 }}>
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
                    {totalBreakdowns}
                </Typography>
            </CardContent>
        </Card>
    </Grid>

    <Grid size={{ xs: 12, md: 4 }}>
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
                    {totalDowntime}
                </Typography>
            </CardContent>
        </Card>
    </Grid>

    <Grid size={{ xs: 12, md: 4 }}>
        <Card
            sx={{
                bgcolor: "#1976d2",
                color: "white"
            }}
        >
            <CardContent>
                <Typography variant="h6">
                    Equipment Affected
                </Typography>

                <Typography variant="h4">
                    {equipmentAffected}
                </Typography>
            </CardContent>
        </Card>
    </Grid>

</Grid>

<Paper
    sx={{
        p: 3,
        mt: 4
    }}
>
    <Typography
        variant="h5"
        gutterBottom
    >
        {
            editingId
                ? "Edit Breakdown"
                : "Add Breakdown"
        }
    </Typography>

    <Grid container spacing={2}>

        <Grid size={{ xs: 12, md: 4 }}>
            <TextField
                fullWidth
                label="Equipment ID"
                value={formData.equipment_id}
                onChange={(e) =>
                    setFormData({
                        ...formData,
                        equipment_id:
                            e.target.value
                    })
                }
            />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
            <TextField
                fullWidth
                type="date"
                value={formData.breakdown_date}
                helperText="Breakdown Date"
                onChange={(e) =>
                    setFormData({
                        ...formData,
                        breakdown_date:
                            e.target.value
                    })
                }
            />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
            <TextField
                fullWidth
                label="Cause"
                value={formData.cause}
                onChange={(e) =>
                    setFormData({
                        ...formData,
                        cause:
                            e.target.value
                    })
                }
            />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
            <TextField
                fullWidth
                label="Downtime Hours"
                type="number"
                value={formData.downtime_hours}
                onChange={(e) =>
                    setFormData({
                        ...formData,
                        downtime_hours:
                            e.target.value
                    })
                }
            />
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
            <TextField
                fullWidth
                label="Resolution"
                value={formData.resolution}
                onChange={(e) =>
                    setFormData({
                        ...formData,
                        resolution:
                            e.target.value
                    })
                }
            />
        </Grid>

        <Grid
    size={{ xs: 12 }}
    sx={{
        display: "flex",
        gap: 2,
        flexWrap: "wrap"
    }}
>
    <Button
        variant="contained"
        onClick={handleAdd}
    >
        {
            editingId
                ? "Update Breakdown"
                : "Add Breakdown"
        }
    </Button>

    <Button
        variant="outlined"
        component="label"
    >
        Choose Excel/CSV

        <input
            hidden
            type="file"
            accept=".xlsx,.csv"
            onChange={(e) =>
                setSelectedFile(
                    e.target.files[0]
                )
            }
        />
    </Button>

    <Button
        variant="contained"
        color="success"
        onClick={handleImport}
    >
        Import Breakdown
    </Button>

    <Button
        variant="contained"
        color="secondary"
        onClick={handleExport}
    >
        Export Excel
    </Button>
</Grid>

    </Grid>

</Paper>


<Paper
    sx={{
        p: 3,
        mt: 4
    }}
>
    <TextField
        fullWidth
        label="Search by Cause"
        value={searchTerm}
        onChange={(e) =>
            setSearchTerm(
                e.target.value
            )
        }
    />
</Paper>


<Paper
    sx={{
        mt: 4
    }}
>
    <TableContainer>
        <Table>

            <TableHead>
                <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>Equipment ID</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Cause</TableCell>
                    <TableCell>Downtime</TableCell>
                    <TableCell>Resolution</TableCell>
                    <TableCell>Actions</TableCell>
                </TableRow>
            </TableHead>

            <TableBody>

                {filteredItems.map(
                    (item) => (
                        <TableRow
                            key={item.id}
                        >
                            <TableCell>
                                {item.id}
                            </TableCell>

                            <TableCell>
                                {item.equipment_id}
                            </TableCell>

                            <TableCell>
                                {item.breakdown_date}
                            </TableCell>

                            <TableCell>
                                {item.cause}
                            </TableCell>

                            <TableCell>
                                {item.downtime_hours}
                            </TableCell>

                            <TableCell>
                                {item.resolution}
                            </TableCell>

                            <TableCell>

                                <Button
    size="small"
    onClick={() =>
        handleEdit(item)
    }
>
    Edit
</Button>

                                <Button
    size="small"
    color="error"
    onClick={() =>
        handleDelete(item.id)
    }
>
    Delete
</Button>

                            </TableCell>

                        </TableRow>
                    )
                )}

            </TableBody>

        </Table>
    </TableContainer>
</Paper>


<Snackbar
    open={snackbar.open}
    autoHideDuration={4000}
    onClose={() =>
        setSnackbar({
            ...snackbar,
            open: false
        })
    }
    anchorOrigin={{
        vertical: "bottom",
        horizontal: "right"
    }}
>
    <Alert
        severity={snackbar.severity}
        variant="filled"
        onClose={() =>
            setSnackbar({
                ...snackbar,
                open: false
            })
        }
    >
        {snackbar.message}
    </Alert>
</Snackbar>

        </div>
    );
}

export default BreakdownPage;