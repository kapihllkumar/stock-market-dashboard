import { useEffect, useState } from 'react'
import axios from 'axios'
import { Card, ListGroup, Spinner } from 'react-bootstrap'

function StockInfo({ symbol }) {
    const [companyInfo, setCompanyInfo] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchCompanyInfo = async () => {
            if (!symbol) return
            
            setLoading(true)
            try {
                const response = await axios.get(`http://localhost:8000/company/${symbol}`)
                setCompanyInfo(response.data)
                setLoading(false)
            } catch (err) {
                setError(err.message)
                setLoading(false)
            }
        }

        fetchCompanyInfo()
    }, [symbol])

    if (!symbol) return null
    if (loading) return <Spinner animation="border" />
    if (error) return <div>Error: {error}</div>

    return (
        <Card>
            <Card.Header>{companyInfo.name} ({companyInfo.symbol})</Card.Header>
            <Card.Body>
                <ListGroup variant="flush">
                    <ListGroup.Item>
                        <strong>Current Price:</strong> ${companyInfo.current_price.toFixed(2)}
                    </ListGroup.Item>
                    <ListGroup.Item>
                        <strong>Day Range:</strong> ${companyInfo.day_low.toFixed(2)} - ${companyInfo.day_high.toFixed(2)}
                    </ListGroup.Item>
                    <ListGroup.Item>
                        <strong>52 Week Range:</strong> ${companyInfo.fifty_two_week_low.toFixed(2)} - ${companyInfo.fifty_two_week_high.toFixed(2)}
                    </ListGroup.Item>
                    <ListGroup.Item>
                        <strong>Volume:</strong> {companyInfo.volume.toLocaleString()}
                    </ListGroup.Item>
                    <ListGroup.Item>
                        <strong>Avg Volume:</strong> {companyInfo.avg_volume.toLocaleString()}
                    </ListGroup.Item>
                </ListGroup>
            </Card.Body>
        </Card>
    )
}

export default StockInfo