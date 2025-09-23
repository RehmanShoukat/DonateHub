import { Button, Form, Input, Typography, message, Card } from 'antd'
import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const initialState = { email: "", password: "" }

const Login = () => {
  const [state, setState] = useState(initialState)
  const [isProcessing, setIsProcessing] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setState(s => ({ ...s, [e.target.name]: e.target.value }))
  }

  const handleLogin = () => {
    let { email, password } = state
    const formData = { email, password }
    setIsProcessing(true)

    axios.post('http://localhost:8000/auth/login', formData)
      .then(({ status, data }) => {
        if (status === 200) {
          message.success(data.message)
          localStorage.setItem("jwt", data.token)

          if (data.role === "donor") {
            navigate("/dashboard/donor")
          } else if (data.role === "ngo") {
            navigate("/dashboard/ngo")
          } else {
            navigate("/") 
          }
        }
      })
      .catch((error) => {
        message.error(error.response?.data?.message || "Login failed")
        console.log('error', error)
      })
      .finally(() => {
        setIsProcessing(false)
      })
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <Card
        className="w-full max-w-md shadow-lg"
        bordered={false}
      >
        <Typography.Title level={2} className="text-center">
          Login
        </Typography.Title>

        <Form layout="vertical" onFinish={handleLogin}>
          <Form.Item label="Email" required>
            <Input
              type="email"
              name="email"
              value={state.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </Form.Item>

          <Form.Item label="Password" required>
            <Input.Password
              name="password"
              value={state.password}
              onChange={handleChange}
              placeholder="Enter your password"
            />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            block
            loading={isProcessing}
          >
            Login
          </Button>
        </Form>

        <div className="text-center mt-4">
          <span>Don&apos;t have an account? </span>
          <Link to="/register" className="text-blue-600 hover:underline">
            Register
          </Link>
        </div>
      </Card>
    </div>
  )
}

export default Login
