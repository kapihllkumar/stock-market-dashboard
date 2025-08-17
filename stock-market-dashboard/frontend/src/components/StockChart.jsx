import { useEffect, useState } from 'react'
import axios from 'axios'
import { Line } from 'react-chartjs-2'
import { Card, Spinner } from 'react-bootstrap'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js'

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
)

function StockChart({ symbol }) {
    const [stockData, setStockData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchStockData = async () => {
            if (!symbol) return
            
            setLoading(true)
            try {
                const response = await axios.get(`http://localhost:8000/stock/${symbol}?period=1mo`)
                setStockData(response.data)
                setLoading(false)
            } catch (err) {
                setError(err.message)
                setLoading(false)
            }
        }

        fetchStockData()
    }, [symbol])

    if (!symbol) return <div>Select a company to view stock data</div>
    if (loading) return <Spinner animation="border" />
    if (error) return <div>Error: {error}</div>

    const chartData = {
        labels: stockData.map(item => item.date),
        datasets: [
            {
                label: 'Closing Price',
                data: stockData.map(item => item.close),
                borderColor: 'rgb(75, 192, 192)',
                tension: 0.1
            }
        ]
    }

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: `${symbol} Stock Price (Last 1 Month)`,
            },
        },
    }

    return (
        <Card>
            <Card.Body>
                <Line data={chartData} options={options} />
            </Card.Body>
        </Card>
    )
}

export default StockChart