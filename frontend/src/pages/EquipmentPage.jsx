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
    getEquipment,
    createEquipment,
    updateEquipment,
    deleteEquipment,
    getEquipmentSummary,
    getEquipmentReliability,
    importEquipment,
    exportEquipment
} from "../services/equipmentService";

import {
    ResponsiveContainer,
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
Legend,
CartesianGrid,
Cell
} from "recharts";

function EquipmentPage() {

    const [summary, setSummary] =
        useState({
            total_equipment: 0,
            active_equipment: 0,
            maintenance_records: 0,
            breakdown_records: 0,
            total_downtime_hours: 0
        });

    const [items, setItems] =
        useState([]);

    const [reliabilityData,
    setReliabilityData] =
    useState([]);

    const [editingId, setEditingId] =
        useState(null);

    const [searchTerm, setSearchTerm] =
        useState("");

    const [selectedFile, setSelectedFile] =
    useState(null);

    const [formData, setFormData] =
        useState({
            equipment_name: "",
            department: "",
            status: "",
            installation_date: "",
            location: "",
            manufacturer: ""
        });

    useEffect(() => {
    loadSummary();
    loadEquipment();
    loadReliability();
    }, []);


const loadEquipment = async () => {

    try {

        const data =
            await getEquipment();

        setItems(data);

    } catch (error) {

        console.log(error);
    }
};

const loadReliability = async () => {

    try {

        const data =
            await getEquipmentReliability();

        setReliabilityData(data);

    } catch (error) {

        console.log(error);
    }
};

const handleAdd = async () => {

    try {

        if (editingId) {

            await updateEquipment(
                editingId,
                formData
            );

            setEditingId(null);

        } else {

            await createEquipment(
                formData
            );
        }

        loadEquipment();
        loadSummary();

        setFormData({
            equipment_name: "",
            department: "",
            status: "",
            installation_date: "",
            location: "",
            manufacturer: ""
        });

    } catch (error) {

        console.log(error);
    }
};

const handleEdit = (
    item
) => {

    setEditingId(item.id);

    setFormData({
        equipment_name:
            item.equipment_name,

        department:
            item.department,

        status:
            item.status,

        installation_date:
            item.installation_date,

        location:
            item.location,

        manufacturer:
            item.manufacturer
    });
};

const handleDelete = async (
    id
) => {

    const confirmDelete =
        window.confirm(
            "Delete this equipment?"
        );

    if (!confirmDelete) {
        return;
    }

    await deleteEquipment(id);

    loadEquipment();
    loadSummary();
};

    const loadSummary = async () => {

        try {

            const data =
                await getEquipmentSummary();

            setSummary(data);

        } catch (error) {

            console.log(error);
        }
    };

    const filteredItems =
    items.filter((item) =>
        item.equipment_name
            ?.toLowerCase()
            .includes(
                searchTerm.toLowerCase()
            )
    );


    const handleImport = async () => {

    if (!selectedFile) {
        alert("Please select a file.");
        return;
    }

    try {

        const result =
            await importEquipment(selectedFile);

        alert(
            `Imported ${result.rows_imported} records.\nSkipped ${result.duplicates_skipped} duplicates.`
        );

        setSelectedFile(null);

        loadEquipment();
        loadSummary();

    } catch (error) {

        console.log(error);

        alert(
            error.response?.data?.detail ||
            "Import failed"
        );
    }
};

const handleExport = async () => {

    try {

        const blob =
            await exportEquipment();

        const url =
            window.URL.createObjectURL(blob);

        const link =
            document.createElement("a");

        link.href = url;

        link.download =
            "Equipment_Report.xlsx";

        document.body.appendChild(link);

        link.click();

        link.remove();

    } catch (error) {

        console.log(error);

        alert(
            "Failed to export equipment data."
        );
    }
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
                Equipment Management
            </Typography>

            <Grid
    container
    spacing={3}
    sx={{
        mt: 1
    }}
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
                    Total Equipment
                </Typography>

                <Typography variant="h4">
                    {summary.total_equipment}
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
                    Active Equipment
                </Typography>

                <Typography variant="h4">
                    {summary.active_equipment}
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
                    Maintenance
                </Typography>

                <Typography variant="h4">
                    {summary.maintenance_records}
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
                    Breakdowns
                </Typography>

                <Typography variant="h4">
                    {summary.breakdown_records}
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
                    Downtime (hrs)
                </Typography>

                <Typography variant="h4">
                    {summary.total_downtime_hours}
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
                ? "Edit Equipment"
                : "Add Equipment"
        }
    </Typography>

    <Grid container spacing={2}>

        <Grid size={{ xs: 12, md: 4 }}>
            <TextField
                fullWidth
                label="Equipment Name"
                value={formData.equipment_name}
                onChange={(e) =>
                    setFormData({
                        ...formData,
                        equipment_name:
                            e.target.value
                    })
                }
            />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
            <TextField
                fullWidth
                label="Department"
                value={formData.department}
                onChange={(e) =>
                    setFormData({
                        ...formData,
                        department:
                            e.target.value
                    })
                }
            />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
            <TextField
                fullWidth
                label="Status"
                value={formData.status}
                onChange={(e) =>
                    setFormData({
                        ...formData,
                        status:
                            e.target.value
                    })
                }
            />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
    <TextField
        fullWidth
        type="date"
        value={formData.installation_date}
        onChange={(e) =>
            setFormData({
                ...formData,
                installation_date:
                    e.target.value
            })
        }
        helperText="Installation Date"
    />
</Grid>

        <Grid size={{ xs: 12, md: 4 }}>
            <TextField
                fullWidth
                label="Location"
                value={formData.location}
                onChange={(e) =>
                    setFormData({
                        ...formData,
                        location:
                            e.target.value
                    })
                }
            />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
            <TextField
                fullWidth
                label="Manufacturer"
                value={formData.manufacturer}
                onChange={(e) =>
                    setFormData({
                        ...formData,
                        manufacturer:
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
                ? "Update Equipment"
                : "Add Equipment"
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
        Import Equipment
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
        label="Search Equipment"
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

                    <TableCell>
                        ID
                    </TableCell>

                    <TableCell>
                        Equipment Name
                    </TableCell>

                    <TableCell>
                        Department
                    </TableCell>

                    <TableCell>
                        Status
                    </TableCell>

                    <TableCell>
                        Installation Date
                    </TableCell>

                    <TableCell>
                        Location
                    </TableCell>

                    <TableCell>
                        Manufacturer
                    </TableCell>

                    <TableCell>
                        Actions
                    </TableCell>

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
                                {
                                    item.equipment_name
                                }
                            </TableCell>

                            <TableCell>
                                {
                                    item.department
                                }
                            </TableCell>

                            <TableCell>
                                {
                                    item.status
                                }
                            </TableCell>

                            <TableCell>
                                {
                                    item.installation_date
                                }
                            </TableCell>

                            <TableCell>
                                {
                                    item.location
                                }
                            </TableCell>

                            <TableCell>
                                {
                                    item.manufacturer
                                }
                            </TableCell>

                            <TableCell>

                               <Button
    size="small"
    onClick={() => handleEdit(item)}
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
        Equipment Reliability Analysis
    </Typography>

    <ResponsiveContainer
        width="100%"
        height={
            Math.max(
                400,
                reliabilityData.length * 50
            )
        }
    >
        <BarChart
            data={reliabilityData}
            layout="vertical"
            margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 20
            }}
        >
            <CartesianGrid
                strokeDasharray="3 3"
            />

            <XAxis
                type="number"
            />

            <YAxis
                type="category"
                dataKey="equipment_name"
                width={Math.min(
                    Math.max(
                        ...reliabilityData.map(
                            item =>
                                item.equipment_name.length * 8
                        ),
                        100
                    ),
                    220
                )}
                tick={{
                    fontSize: 12
                }}
            />

            <Tooltip />

            <Legend
                verticalAlign="top"
                height={36}
            />

            <Bar
                dataKey="breakdown_count"
                name="Breakdowns"
                fill="#1976d2"
                radius={[0, 4, 4, 0]}
            />

            <Bar
                dataKey="downtime_hours"
                name="Downtime Hours"
                fill="#ed6c02"
                radius={[0, 4, 4, 0]}
            />
        </BarChart>
    </ResponsiveContainer>
</Paper>
        </div>
    );
}

export default EquipmentPage;

