import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Alert,
} from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from 'recharts';
import { useAuth } from '../context/AuthContext';

const Reports = () => {
  const { isAdmin, isNGO } = useAuth();
  const [reports, setReports] = useState({});
  const [timeRange, setTimeRange] = useState('monthly');
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAdmin || isNGO) {
      fetchReports();
    }
  }, [timeRange, isAdmin, isNGO]);

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch(`/api/reports.php?range=${timeRange}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch reports');
      }
      
      const data = await response.json();
      setReports(data);
      prepareChartData(data);
    } catch (error) {
      console.error('Failed to fetch reports:', error);
      setError('Failed to load reports data');
      setReports({});
      setChartData([]);
    } finally {
      setLoading(false);
    }
  };

  const prepareChartData = (data) => {
    if (data.adoptionTrends && Array.isArray(data.adoptionTrends)) {
      setChartData(data.adoptionTrends);
    } else {
      setChartData([
        { period: 'Jan', adoptions: 0, donations: 0 },
        { period: 'Feb', adoptions: 0, donations: 0 },
        { period: 'Mar', adoptions: 0, donations: 0 }
      ]);
    }
  };

  const handleExportCSV = async () => {
    try {
      const response = await fetch(`/api/reports.php?export=csv&range=${timeRange}`);
      
      if (!response.ok) {
        throw new Error('Failed to export CSV');
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `reports-${timeRange}-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Failed to export CSV:', error);
      alert('Failed to export CSV file');
    }
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  const defaultSpeciesDistribution = [
    { name: 'Dogs', value: 0 },
    { name: 'Cats', value: 0 },
    { name: 'Others', value: 0 }
  ];

  if (!isAdmin && !isNGO) {
    return (
      <Box>
        <Typography variant="h4" gutterBottom>
          Access Denied
        </Typography>
        <Typography>
          You don't have permission to view reports.
        </Typography>
      </Box>
    );
  }

  if (loading) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography>Loading reports...</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">
          Reports & Analytics
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <FormControl sx={{ minWidth: 120 }}>
            <InputLabel>Time Range</InputLabel>
            <Select
              value={timeRange}
              label="Time Range"
              onChange={(e) => setTimeRange(e.target.value)}
            >
              <MenuItem value="weekly">Weekly</MenuItem>
              <MenuItem value="monthly">Monthly</MenuItem>
              <MenuItem value="yearly">Yearly</MenuItem>
            </Select>
          </FormControl>
          <Button
            variant="outlined"
            onClick={handleExportCSV}
            disabled={loading}
          >
            Export CSV
          </Button>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Statistics Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Adoptions
              </Typography>
              <Typography variant="h4">
                {reports.totalAdoptions || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Donations
              </Typography>
              <Typography variant="h4">
                ${reports.totalDonations || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Available Pets
              </Typography>
              <Typography variant="h4">
                {reports.availablePets || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Pending Applications
              </Typography>
              <Typography variant="h4">
                {reports.pendingApplications || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Adoption Trends Chart */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Adoption Trends
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="period" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="adoptions"
                    stroke="#8884d8"
                    activeDot={{ r: 8 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="donations"
                    stroke="#82ca9d"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Species Distribution Chart */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Species Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={reports.speciesDistribution || defaultSpeciesDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {(reports.speciesDistribution || defaultSpeciesDistribution).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Popular Pets Table */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Most Popular Pets
              </Typography>
              <TableContainer component={Paper}>
                {reports.popularPets && reports.popularPets.length > 0 ? (
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Pet Name</TableCell>
                        <TableCell>Species</TableCell>
                        <TableCell>Breed</TableCell>
                        <TableCell>Adoption Applications</TableCell>
                        <TableCell>Success Rate</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {reports.popularPets.map((pet) => (
                        <TableRow key={pet.pet_id}>
                          <TableCell>{pet.name}</TableCell>
                          <TableCell>{pet.species}</TableCell>
                          <TableCell>{pet.breed}</TableCell>
                          <TableCell>{pet.application_count || 0}</TableCell>
                          <TableCell>{(pet.success_rate || 0)}%</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <Box sx={{ p: 3, textAlign: 'center' }}>
                    <Typography color="text.secondary">
                      No popular pets data available
                    </Typography>
                  </Box>
                )}
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Reports;