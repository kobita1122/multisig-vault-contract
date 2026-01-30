# Multi-Signature Vault Contract

This repository contains a robust, expert-level implementation of a Multi-Signature Wallet (MultiSig). It allows a group of owners to collectively manage funds, where a predefined number of approvals (threshold) is required before any transaction can be executed on-chain.

## Key Features
- **Flexible Ownership**: Supports multiple owner addresses.
- **Adjustable Threshold**: Set the minimum number of signatures required for execution.
- **Transaction Queuing**: Propose transactions and let other owners review and confirm.
- **Security First**: Prevents re-entrancy and unauthorized access through strict modifiers.

## How to Use
1. **Deploy**: Provide a list of owner addresses and the required confirmation count to the constructor.
2. **Submit**: Any owner can call `submitTransaction` to propose a spend.
3. **Confirm**: Other owners call `confirmTransaction` for a specific transaction ID.
4. **Execute**: Once the threshold is met, anyone can call `executeTransaction` to trigger the transfer.
