---
title: Workflows Directory
description: CI/CD workflow automation and configuration
category: Project
type: Index
audience: Developers
date: 2026-12-17
---

# GitHub Actions Workflows

This directory contains GitHub Actions workflow definitions for CI/CD automation.

## Workflows

| Workflow | Description |
|----------|-------------|
| **ci.yml** | Lint (JS, CSS, PHP), build and Jest on push/PR to `develop` |
| **i18n.yml** | POT/JSON translation file generation and i18n validation |
| **performance.yml** | Build and asset-size report on push/PR to `develop` |
| **theme-json-validate.yml** | Validates `theme.json` against `.github/schemas/theme.6.9.json` |
| **deploy-wporg.yml** | WordPress.org theme directory deployment (release/manual) |

## Triggers

| Trigger | Workflows |
|---------|-----------|
| Push to develop | ci.yml, i18n.yml, performance.yml |
| Pull request to develop | ci.yml, performance.yml |
| Changes to theme.json | theme-json-validate.yml |
| Release published | deploy-wporg.yml |
| Manual dispatch | deploy-wporg.yml, i18n.yml |

## Configuration

Lockfiles are not committed in this repository (`.gitignore`), so the workflows use
`npm install` and do not enable the `npm` cache of `actions/setup-node`.

Required repository secrets:

- `SVN_USERNAME` - WordPress.org SVN username
- `SVN_PASSWORD` - WordPress.org SVN password

## Usage

GitHub Actions automatically executes these workflows based on configured triggers. Check individual workflow files for specific configuration details.
