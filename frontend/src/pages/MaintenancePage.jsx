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
    TableRow
} from "@mui/material";

import {
    useEffect,
    useState
} from "react";

import {
    getMaintenance,
    createMaintenance,
    updateMaintenance,
    deleteMaintenance
} from "../services/maintenanceService";

function MaintenancePage() {

    const [items, setItems] =
        useState([]);

    const [editingId, setEditingId] =
        useState(null);

    const [searchTerm, setSearchTerm] =
        useState("");

    const [formData, setFormData] =
        useState({
            equipment_id: "",
            maintenance_type: "",
            date: "",
            remarks: ""
        });

    useEffect(() => {
        loadMaintenance();
    }, []);

    const loadMaintenance = async () => {

        try {

            const data =
                await getMaintenance();

            setItems(data);

        } catch (error) {

            console.log(error);
        }
    };


    const handleAdd = async () => {

    try {

        if (editingId) {

            await updateMaintenance(
                editingId,
                formData
            );

            setEditingId(null);

        } else {

            await createMaintenance(
                formData
            );
        }

        loadMaintenance();

        setFormData({
            equipment_id: "",
            maintenance_type: "",
            date: "",
            remarks: ""
        });

    } catch (error) {

        console.log(error);
    }
};


const handleEdit = (item) => {

    console.log("Edit clicked", item);

    setEditingId(item.id);

    setFormData({
        equipment_id: item.equipment_id,
        maintenance_type: item.maintenance_type,
        date: item.date,
        remarks: item.remarks
    });
};

const handleDelete = async (id) => {

    const confirmDelete =
        window.confirm(
            "Delete this maintenance record?"
        );

    if (!confirmDelete) {
        return;
    }

    try {

        await deleteMaintenance(id);

        loadMaintenance();

    } catch (error) {

        console.log(error);
    }
};

    const totalMaintenance =
        items.length;

    const preventiveCount =
        items.filter(
            (item) =>
                item.maintenance_type
                    ?.toLowerCase() ===
                "preventive"
        ).length;

    const correctiveCount =
        items.filter(
            (item) =>
                item.maintenance_type
                    ?.toLowerCase() ===
                "corrective"
        ).length;

    const filteredItems =
    items.filter((item) =>
        item.maintenance_type
            ?.toLowerCase()
            .includes(
                searchTerm.toLowerCase()
            )
    );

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
                Maintenance Management
            </Typography>

            <Grid
                container
                spacing={3}
                sx={{ mt: 1 }}
            >

                <Grid size={{ xs: 12, md: 4 }}>
                    <Card
                        sx={{
                            bgcolor: "#1976d2",
                            color: "white"
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6">
                                Total Maintenance
                            </Typography>

                            <Typography variant="h4">
                                {totalMaintenance}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                    <Card
                        sx={{
                            bgcolor: "#2e7d32",
                            color: "white"
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6">
                                Preventive
                            </Typography>

                            <Typography variant="h4">
                                {preventiveCount}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                    <Card
                        sx={{
                            bgcolor: "#ed6c02",
                            color: "white"
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6">
                                Corrective
                            </Typography>

                            <Typography variant="h4">
                                {correctiveCount}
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
                ? "Edit Maintenance"
                : "Add Maintenance"
        }
    </Typography>

    <Grid container spacing={2}>

        <Grid size={{ xs: 12, md: 3 }}>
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

        <Grid size={{ xs: 12, md: 3 }}>
            <TextField
                fullWidth
                label="Maintenance Type"
                placeholder="Preventive / Corrective"
                value={formData.maintenance_type}
                onChange={(e) =>
                    setFormData({
                        ...formData,
                        maintenance_type:
                            e.target.value
                    })
                }
            />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
            <TextField
                fullWidth
                type="date"
                helperText="Maintenance Date"
                value={formData.date}
                onChange={(e) =>
                    setFormData({
                        ...formData,
                        date:
                            e.target.value
                    })
                }
            />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
            <TextField
                fullWidth
                label="Remarks"
                value={formData.remarks}
                onChange={(e) =>
                    setFormData({
                        ...formData,
                        remarks:
                            e.target.value
                    })
                }
            />
        </Grid>

        <Grid size={{ xs: 12 }}>
            <Button
                variant="contained"
                onClick={handleAdd}
            >
                {
                    editingId
                        ? "Update Maintenance"
                        : "Add Maintenance"
                }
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
        label="Search by Maintenance Type"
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
                    <TableCell>Type</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Remarks</TableCell>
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
                                {item.maintenance_type}
                            </TableCell>

                            <TableCell>
                                {item.date}
                            </TableCell>

                            <TableCell>
                                {item.remarks}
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
                                        handleDelete(
                                            item.id
                                        )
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




        </div>
    );
}

export default MaintenancePage;