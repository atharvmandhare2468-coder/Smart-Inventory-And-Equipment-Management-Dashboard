import { useEffect, useState } from "react";

import {
    getInventory,
    createInventory,
    deleteInventory,
    updateInventory,
    getInventorySummary,
    getCategoryDistribution,
    importInventory
} from "../services/inventoryService";

import {
    Container,
    Typography,
    TextField,
    Button,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Grid,
    Card,
    CardContent,
    Snackbar,
    Alert   
} from "@mui/material";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";




function InventoryPage() {

    const [items, setItems] =
        useState([]);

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

    const [summary, setSummary] =
        useState({
            total_items: 0,
            total_quantity: 0,
            low_stock_count: 0,
            total_inventory_value: 0
        });

    const [categoryData, setCategoryData] =
    useState([]);

    const [editingId, setEditingId] =
        useState(null);

    const [formData, setFormData] =
        useState({
            item_name: "",
            category: "",
            quantity: "",
            minimum_quantity: "",
            unit_price: "",
            supplier: "",
            location: ""
        });

    useEffect(() => {

    loadInventory();
    loadSummary();
    loadCategoryData();

}, []);

    const loadInventory = async () => {

        try {

            const data =
                await getInventory();

            setItems(data);

        } catch (error) {

            console.log(error);
        }
    };

    const loadSummary = async () => {

        try {

            const data =
                await getInventorySummary();

            setSummary(data);

        } catch (error) {

            console.log(error);
        }
    };


    const loadCategoryData =
    async () => {

        const data =
            await getCategoryDistribution();

        const formatted =
            Object.entries(data).map(
                ([name, value]) => ({
                    name,
                    value
                })
            );

        setCategoryData(
            formatted
        );
    };

    const handleSave = async () => {

        try {

            if (editingId) {

                await updateInventory(
                    editingId,
                    formData
                );

                setEditingId(null);

            } else {

                await createInventory(
                    formData
                );
            }

            await loadInventory();
            await loadSummary();

            setFormData({
                item_name: "",
                category: "",
                quantity: "",
                minimum_quantity: "",
                unit_price: "",
                supplier: "",
                location: ""
            });

        } catch (error) {

            console.log(error);
        }
    };

    const handleEdit = (item) => {

        setEditingId(item.id);

        setFormData({
            item_name: item.item_name,
            category: item.category,
            quantity: item.quantity,
            minimum_quantity:
                item.minimum_quantity,
            unit_price:
                item.unit_price,
            supplier: item.supplier,
            location: item.location
        });
    };

    const handleDelete = async (
        id
    ) => {

        if (
            !window.confirm(
                "Delete this item?"
            )
        ) {
            return;
        }

        try {

            await deleteInventory(id);

            await loadInventory();
            await loadSummary();

        } catch (error) {

            console.log(error);
        }
    };

    const handleImport = async () => {

    if (!selectedFile) {
        alert("Please select a file.");
        return;
    }

    try {

        const result =
            await importInventory(selectedFile);

        setSnackbar({
            open: true,
            message:
                `Imported ${result.rows_imported} records. ` +
                `Skipped ${result.duplicates_skipped} duplicates.`,
            severity: "success"
        });

        setSelectedFile(null);

        await loadInventory();
        await loadSummary();
        await loadCategoryData();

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


    const exportInventoryExcel = () => {

    window.open(
        "http://127.0.0.1:8000/inventory/export/excel",
        "_blank"
    );
};

    return (
        <Container sx={{ mt: 4 }}>

            <Typography
    variant="h3"
    gutterBottom
>
    Smart Inventory Dashboard
</Typography>



            <Grid
                container
                spacing={2}
                sx={{ mb: 4 }}
            >

                <Grid size={{ xs: 12, md: 3 }}>
                    <Card
    sx={{
        bgcolor: "#1976d2",
        color: "white"
    }}
>
                        <CardContent>
                            <Typography variant="h6">
                                Total Items
                            </Typography>

                            <Typography variant="h4">
                                {summary.total_items}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 3 }}>
                    <Card
    sx={{
        bgcolor: "#2e7d32",
        color: "white"
    }}
>
                        <CardContent>
                            <Typography variant="h6">
                                Total Quantity
                            </Typography>

                            <Typography variant="h4">
                                {summary.total_quantity}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 3 }}>
                    <Card
    sx={{
        bgcolor: "#ed6c02",
        color: "white"
    }}
>
                        <CardContent>
                            <Typography variant="h6">
                                Low Stock
                            </Typography>

                            <Typography variant="h4">
                                {summary.low_stock_count}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 3 }}>
                    <Card
    sx={{
        bgcolor: "#7b1fa2",
        color: "white"
    }}
>
                        <CardContent>
                            <Typography variant="h6">
                                Inventory Value
                            </Typography>

                            <Typography variant="h4">
                                ₹{summary.total_inventory_value}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

            </Grid>

<Paper
    sx={{
        p: 3,
        mb: 4
    }}
>
    <Typography
        variant="h5"
        gutterBottom
    >
        Category Distribution
    </Typography>

    <ResponsiveContainer
    width="100%"
    height={
        Math.max(
            420,
            categoryData.length * 40
        )
    }
>

        <BarChart
    data={categoryData}
    layout="vertical"
    margin={{
        top: 20,
        right: 30,
        left: 80,
        bottom: 20
    }}
>
    <CartesianGrid strokeDasharray="3 3" />

    <XAxis
        type="number"
        tick={{
            fontSize: 13
        }}
    />

    <YAxis
    type="category"
    dataKey="name"
    width={140}
    tick={{
        fontSize: 12
    }}
/>

    <Tooltip
    formatter={(value) => [
        `${value} units`,
        "Quantity"
    ]}
/>

    <Legend
    verticalAlign="top"
    height={36}
/>

    <Bar
        dataKey="value"
        name="Quantity"
        fill="#1976d2"
        radius={[0, 4, 4, 0]}
    />
</BarChart>


    </ResponsiveContainer>
</Paper>

<Paper
    sx={{
        p: 3,
        mb: 4
    }}
>
                <Typography
                    variant="h5"
                    gutterBottom
                >
                    {
                        editingId
                            ? "Edit Inventory Item"
                            : "Add Inventory Item"
                    }
                </Typography>

                <Grid container spacing={2}>

    <Grid size={{ xs: 12, md: 6 }}>
        <TextField
            fullWidth
            label="Item Name"
            value={formData.item_name}
            onChange={(e) =>
                setFormData({
                    ...formData,
                    item_name: e.target.value
                })
            }
        />
    </Grid>

    <Grid size={{ xs: 12, md: 6 }}>
        <TextField
            fullWidth
            label="Category"
            value={formData.category}
            onChange={(e) =>
                setFormData({
                    ...formData,
                    category: e.target.value
                })
            }
        />
    </Grid>

    <Grid size={{ xs: 12, md: 6 }}>
        <TextField
            fullWidth
            label="Quantity"
            type="number"
            value={formData.quantity}
            onChange={(e) =>
                setFormData({
                    ...formData,
                    quantity: Number(
                        e.target.value
                    )
                })
            }
        />
    </Grid>

    <Grid size={{ xs: 12, md: 6 }}>
        <TextField
            fullWidth
            label="Minimum Quantity"
            type="number"
            value={formData.minimum_quantity}
            onChange={(e) =>
                setFormData({
                    ...formData,
                    minimum_quantity:
                        Number(
                            e.target.value
                        )
                })
            }
        />
    </Grid>

    <Grid size={{ xs: 12, md: 6 }}>
        <TextField
            fullWidth
            label="Unit Price"
            type="number"
            value={formData.unit_price}
            onChange={(e) =>
                setFormData({
                    ...formData,
                    unit_price:
                        Number(
                            e.target.value
                        )
                })
            }
        />
    </Grid>

    <Grid size={{ xs: 12, md: 6 }}>
        <TextField
            fullWidth
            label="Supplier"
            value={formData.supplier}
            onChange={(e) =>
                setFormData({
                    ...formData,
                    supplier:
                        e.target.value
                })
            }
        />
    </Grid>

    <Grid size={{ xs: 12 }}>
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
        onClick={handleSave}
    >
        {
            editingId
                ? "Update Item"
                : "Add Item"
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
        Import Inventory
    </Button>

    <Button
        variant="contained"
        color="secondary"
        onClick={exportInventoryExcel}
    >
        Export Excel
    </Button>
</Grid>


</Grid>
            </Paper>


            <Paper
    sx={{
        p: 2,
        mb: 2
    }}
>
    <TextField
        fullWidth
        label="Search Inventory"
        value={searchTerm}
        onChange={(e) =>
            setSearchTerm(
                e.target.value
            )
        }
    />
</Paper>

            <TableContainer
                component={Paper}
            >
                <Table>

                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Item Name</TableCell>
                            <TableCell>Category</TableCell>
                            <TableCell>Quantity</TableCell>
                            <TableCell>Minimum Qty</TableCell>
                            <TableCell>Unit Price</TableCell>
                            <TableCell>Supplier</TableCell>
                            <TableCell>Location</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {items
    .filter((item) =>
        item.item_name
            .toLowerCase()
            .includes(
                searchTerm.toLowerCase()
            )
    )
    .map((item) => (
                            <TableRow
    key={item.id}
    sx={{
        backgroundColor:
            item.quantity <
            item.minimum_quantity
                ? "#ffebee"
                : "inherit"
    }}
>
<TableCell>
    {item.id}
</TableCell>

<TableCell>
    {item.item_name}
</TableCell>

<TableCell>
    {item.category}
</TableCell>

<TableCell>
    {item.quantity}

    {item.quantity <
        item.minimum_quantity && (
        <Typography
            variant="caption"
            color="error"
            sx={{
                ml: 1,
                fontWeight: "bold"
            }}
        >
            LOW STOCK
        </Typography>
    )}
</TableCell>

                                <TableCell>
                                    {item.minimum_quantity}
                                </TableCell>

                                <TableCell>
                                    ₹{item.unit_price}
                                </TableCell>

                                <TableCell>
                                    {item.supplier}
                                </TableCell>

                                <TableCell>
                                    {item.location}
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
                        ))}
                    </TableBody>

                </Table>
            </TableContainer>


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


        

        </Container>
    );
}

export default InventoryPage;