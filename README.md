# Multi-Source Candidate Data Transformer

## Overview

This project transforms candidate data from multiple heterogeneous sources into one canonical profile.

Implemented Sources:
- Recruiter CSV (Structured)
- Resume TXT (Unstructured)

The system parses, normalizes, merges, validates, and projects configurable output.

---

## Architecture Flow

```text
Input Sources
   ↓
Parsers
   ↓
Normalization Layer
   ↓
Merge Engine
   ↓
Confidence Layer
   ↓
Projection Layer
   ↓
Validation
   ↓
Output JSON
```

---

## Features

- Multi-source data ingestion
- Structured + unstructured parsing
- Phone normalization (E.164)
- Skill normalization (canonical lowercase)
- Deduplication
- Provenance tracking
- Confidence scoring
- Configurable output projection
- Schema validation
- Graceful degradation

---

## Project Structure

```text
src/
├── parsers/
│   ├── recruiterCsv.js
│   ├── resumeParser.js
├── normalizers/
│   ├── phone.js
│   ├── skills.js
├── merger/
│   ├── mergeProfiles.js
├── config/
│   ├── projector.js
├── validators/
│   ├── schema.js
├── cli.js

inputs/
├── recruiter.csv
├── resume.txt
├── config.json
```

---

## Installation

Clone repository:

```bash
git clone <repo-link>
cd eightfold-transformer
```

Install dependencies:

```bash
npm install
```

---

## Run Project

```bash
npm start
```

Output:

```text
Output saved to output.json
```

---

## Sample Input

### recruiter.csv

```csv
name,email,phone,current_company,title
Sahil Panda,sahil@gmail.com,9876543210,Google,SDE
```

---

### resume.txt

```text
Sahil Panda
Software Engineer

Email: sahil@gmail.com
Phone: +91 9876543210

Skills:
React, Node.js, MongoDB
```

---

## Configurable Output

Example config:

```json
{
  "fields": [
    { "path": "full_name" },
    { "path": "emails" },
    { "path": "phones" }
  ],
  "include_confidence": true
}
```

This allows:
- dynamic field selection
- output reshaping
- confidence toggling

without code changes.

---

## Edge Cases Handled

- Missing phone → null
- Duplicate emails → removed
- Invalid phone → ignored
- Empty resume → partial profile
- Malformed CSV → graceful fallback

---

## Scope

Implemented:
- Recruiter CSV
- Resume TXT
- CLI Interface
- Validation
- Projection Layer
- Confidence Scoring

Deferred:
- GitHub API integration
- LinkedIn profile parsing
- Advanced NLP extraction

---

## Tech Stack

- Node.js
- JavaScript
- csv-parser
- zod
- uuid
- libphonenumber-js
- pdf-parse