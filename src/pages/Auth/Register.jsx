import { Button, Form, Input, Typography, message, Card } from 'antd'
import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const initialState = { fullName: "", email: "", password: "", confirmPassword: "" }

const Register = () => {
  const [state, setState] = useState(initialState)
  const [isProcessing, setIsProcessing] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setState(s => ({ ...s, [e.target.name]: e.target.value }))
  }

  const handleRegister = async () => {
    let { fullName, email, password, confirmPassword } = state
    const formData = { fullName, email, password, confirmPassword }
    setIsProcessing(true)

    await axios.post('http://localhost:8000/auth/register', formData)
      .then(({ status, data }) => {
        if (status === 201) {
          message.success(data.message)
          navigate("/dashboard/donor")
        }
      })
      .catch((error) => {
        message.error(error.response?.data?.message || "Something went wrong")
        console.error(error)
      })
      .finally(() => {
        setIsProcessing(false)
      })
  }

  return (
    <div
      className="bg-cover bg-center min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundImage:
          "url('https://res.cloudinary.com/dl6mko7z1/image/upload/v1753079907/pexels-catscoming-406152_ecfpac.jpg')",
      }}
    >
      <Card
        className="w-full max-w-md shadow-lg"
        bordered={false}
        style={{ background: "rgba(255,255,255,0.85)" }}
      >
        <Typography.Title level={2} className="!text-3xl font-bold text-center mb-4">
          Register
        </Typography.Title>

        <Form layout="vertical" onFinish={handleRegister}>
          <Form.Item
            name="fullName"
            label="Full Name"
            rules={[{ required: true, message: "Please enter your full name" }]}
          >
            <Input
              placeholder="Enter your full name"
              name="fullName"
              value={state.fullName}
              onChange={handleChange}
            />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, type: "email", message: "Please enter a valid email" }]}
          >
            <Input
              placeholder="Enter your email"
              name="email"
              value={state.email}
              onChange={handleChange}
            />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: "Please enter a valid password" }]}
          >
            <Input.Password
              name="password"
              placeholder="Enter your password"
              value={state.password}
              onChange={handleChange}
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="Confirm Password"
            rules={[{ required: true, message: "Please confirm your password" }]}
          >
            <Input.Password
              name="confirmPassword"
              placeholder="Confirm your password"
              value={state.confirmPassword}
              onChange={handleChange}
            />
          </Form.Item>

          <Form.Item>
            <Button
              htmlType="submit"
              type="primary"
              block
              loading={isProcessing}
              className="!bg-green-500 hover:!bg-green-400 duration-300"
            >
              Register
            </Button>
          </Form.Item>

          <div className="text-center">
            <span>Already have an account? </span>
            <Link to="/auth/login" className="!underline !text-green-600">
              Login
            </Link>
          </div>
        </Form>
      </Card>
    </div>
  )
}

export default Register
