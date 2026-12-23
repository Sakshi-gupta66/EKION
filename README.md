# EKION — Multi-Agent AI Platform

A production-style multi-agent AI platform built on a microservices
architecture: a React/Redux frontend talks to Node.js/Express services
through an API gateway, with JWT authentication, Redis-backed sessions
and conversation memory, and LangGraph agent workflows behind a
dedicated agent service.

## Features

- **Chat with AI agents** from a React + Redux frontend (Vite), with
  starter prompts and rich message formatting (tables, code blocks)
- **API gateway** as the single entry point for all frontend requests
- **JWT authentication** with sessions stored in Redis, protected routes
- **Agent service** running LangGraph workflows:
  - Chat agent and web-search agent
  - Coding agent with an artifact panel — multi-file code generation
    (HTML/CSS/JavaScript) with live preview and copy support
  - Image generation agent (detailed-prompt flow via Pollinations.ai)
  - PDF and PPTX generation agents (PDFKit / pptxgenjs, files stored
    on AWS S3 with expiring presigned download URLs)
- **Chat service** with conversation history in Redis-backed memory,
  so context survives across messages
- **RAG over uploaded documents** — chunking, embeddings, vector
  search, grounded answers
- **Billing & credits** — Razorpay orders/payments with per-request
  credit deduction
- **Redis-based rate limiting**, responsive UI with loading states
  and auto-scroll
- **MongoDB** for persistent application data

## Architecture

```
frontend/          React + Redux (Vite) — chat interface, artifact panel
backend/
  gateways/        API gateway — routing and request entry point
  services/
    auth/          Authentication, JWT + Redis sessions
    chat/          Conversations, Redis-backed memory
    agent/         LangGraph agents (chat, search, coding, vision,
                   PDF/PPT generation, RAG)
    billing/       Razorpay payments, credit deduction
  shared/          Code shared across backend services
```

Requests flow: **frontend → API gateway → auth / chat / agent /
billing services**, with Redis holding sessions, conversation memory
and rate-limit counters, MongoDB holding persistent data, and AWS S3
holding generated files.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React, Redux, Vite, JavaScript |
| Backend | Node.js, Express, REST APIs, microservices |
| Agents | LangGraph, LangChain, Gemini |
| RAG | Document chunking, embeddings, vector search |
| Data & memory | MongoDB, Redis (sessions, memory, rate limiting) |
| Auth | JWT with Redis-backed sessions |
| Payments | Razorpay |


