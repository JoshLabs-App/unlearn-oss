# Security Policy

## Reporting a vulnerability

Please report security issues privately via GitHub Security Advisories
("Report a vulnerability" on the Security tab) instead of opening a public
issue. We will acknowledge and fix confirmed issues before public disclosure.

## Secrets

This repository contains no credentials. Any deployment must supply its own
secrets via environment variables / GitHub Actions Secrets — never commit
them. CI workflows in this repo do not receive secrets on pull requests from
forks and never print secret values.
