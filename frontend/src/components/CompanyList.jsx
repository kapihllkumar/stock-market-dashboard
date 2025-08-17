import { useEffect, useState } from 'react'
import axios from 'axios'
import { ListGroup } from 'react-bootstrap'

function CompanyList({ onCompanySelect }) {
    const [companies, setCompanies] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchCompanies = async () => {
            try {
                const response = await axios.get('http://localhost:8000/companies/')
                setCompanies(response.data)
                setLoading(false)
                if (response.data.length > 0) {
                    onCompanySelect(response.data[0].symbol)
                }
            } catch (err) {
                setError(err.message)
                setLoading(false)
            }
        }
        fetchCompanies()
    }, [onCompanySelect])

    if (loading) return <div>Loading companies...</div>
    if (error) return <div>Error: {error}</div>

    return (
        <ListGroup>
            {companies.map(company => (
                <ListGroup.Item 
                    action 
                    key={company.symbol}
                    onClick={() => onCompanySelect(company.symbol)}
                >
                    {company.name} ({company.symbol})
                </ListGroup.Item>
            ))}
        </ListGroup>
    )
}

export default CompanyList