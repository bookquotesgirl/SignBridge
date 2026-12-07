# SignBridge

# Naming and Version Control Conventions

**Document Type:** Software Configuration Management (SCM) Document  
**Project Name:** SignBridge  
**Document Version:** 1.0

---

## 1. Introduction

This document establishes the naming and version control conventions for all Configuration Items (CIs) and project artifacts within SignBridge.

The purpose of these conventions is to ensure consistency, traceability, organization, and effective management of project deliverables throughout the software development lifecycle.

The document defines standardized rules for Configuration Item (CI) identification, file naming, version numbering, and status labeling. It also provides guidelines for repository organization and maintenance of the Configuration Item Register.

All project members are expected to follow these conventions when creating, modifying, reviewing, and maintaining project artifacts.

## 2. Configuration Item Identification

### 2.1. CI Identifier Format

Each Configuration Item (CI) within the SignBridge project shall be assigned a unique alphanumeric identifier using the following format:

**SB-[CATEGORY]-[NUMBER]**

Where:

- **SB:** Represents the SignBridge project code.
- **CATEGORY:** A two- or three-letter uppercase abbreviation representing the CI category, as defined in the Software Configuration Management Plan (SCMP).
- **NUMBER:** A sequential three-digit number beginning with 001.

For example, `SB-REQ-001` identifies the first requirements-related configuration item.

Each CI identifier must be unique across the project and must not be reassigned to another configuration item, even if the original item is retired.

### 2.2. CI Category Codes

The following category codes are adopted from the SignBridge SCMP:

| Category Code | Description                                     | Examples                                                              |
| ------------- | ----------------------------------------------- | --------------------------------------------------------------------- |
| REQ           | Requirements and specifications                 | Business requirements, functional requirements, use cases             |
| DES           | Design artifacts and architecture documentation | System architecture diagrams, UI/UX mockups                           |
| SRC           | Source code                                     | Front-end code, back-end code, algorithms                             |
| DB            | Database artifacts                              | Database schemas, models, migration scripts                           |
| AI            | Artificial Intelligence artifacts               | Sign-recognition models, training code, algorithms                    |
| DATA          | Data resources                                  | Datasets, data dictionaries, external data resources                  |
| TST           | Testing artifacts                               | Test plans, test cases, test scripts, test results                    |
| CFG           | Configuration and environment files             | Deployment scripts, build configurations, environment settings        |
| DOC           | Project documentation                           | User guides, administration manuals, meeting minutes, change requests |
| SCM           | Software Configuration Management artifacts     | SCMP, CI inventory, baselines, release records                        |

Each configuration item shall be classified under the most appropriate category based on its primary purpose.

If an artifact does not directly fit an existing category, it shall be assigned to the closest applicable category. The reason for the classification should be documented when necessary.

The Configuration Identification Lead is responsible for assigning and maintaining CI identifiers in the official CI inventory.

### 2.3. CI Identifier Examples

The following examples demonstrate how CI identifiers are assigned:

| CI Identifier | Configuration Item                     |
| ------------- | -------------------------------------- |
| SB-REQ-001    | Business Requirements Document         |
| SB-DES-001    | System Architecture Diagram            |
| SB-SRC-001    | Front-End Source Code                  |
| SB-DB-001     | Initial Database Schema                |
| SB-AI-001     | Sign-Recognition Model                 |
| SB-TST-001    | Test Plan                              |
| SB-SCM-001    | Software Configuration Management Plan |

CI identifiers must be recorded in the official CI Register. They are separate from file names, Git branch names, and Git tags.

Where applicable, CI identifiers should also appear in document headers or metadata to support traceability.

## 3. File Naming Conventions

### 3.1. General File Naming Format

All project artifacts shall follow a standardized file naming format to ensure consistency and ease of identification.

The general naming format is:

**ProjectName_ArtifactName_Version_YYYYMMDD.ext**

The format consists of the following elements:

- **ProjectName:** The official project name, which shall always be `SignBridge`.
- **ArtifactName:** A short and descriptive name identifying the artifact. CamelCase or TitleCase shall be used without spaces.
- **Version:** The current version number of the artifact, following the version numbering rules defined in Section 4.
- **YYYYMMDD:** The creation or last-update date, represented using year, month, and day.
- **ext:** The appropriate file extension, such as `.docx`, `.pdf`, `.xlsx`, `.py`, or `.sql`.

Underscores (\_) shall separate the different elements of the filename.

### 3.2. File Naming Examples

The following examples illustrate the application of the naming convention:

| Artifact                          | Example Filename                                    |
| --------------------------------- | --------------------------------------------------- |
| Business Requirements Document    | `SignBridge_BusinessRequirements_0.1_20260115.docx` |
| System Architecture Specification | `SignBridge_SystemArchitecture_1.0_20260320.pdf`    |
| Test Cases                        | `SignBridge_TestCases_1.2_20260610.xlsx`            |
| Database Schema                   | `SignBridge_DatabaseSchema_0.1_20260420.sql`        |
| User Guide                        | `SignBridge_UserGuide_0.1_20260510.docx`            |

For directories containing multiple related source files, the directory structure and individual file names shall follow the applicable project naming rules.

### 3.3. File Naming Guidelines

All project members shall observe the following naming guidelines:

1. Every project artifact must have a clear and descriptive filename.
2. The project prefix `SignBridge` must be used consistently.
3. Underscores shall be used to separate filename components.
4. Spaces and unnecessary special characters must be avoided.
5. Version numbers and dates must accurately reflect the artifact's current revision.
6. Standard file extensions must be retained.
7. CI identifiers must be recorded in document headers or metadata where applicable, rather than being included in the filename.
8. Existing filenames must be updated when a new version or revision is formally created.

Git branches, commit messages, and Git tags shall follow their respective version control conventions rather than the artifact filename format.

## 4. Version Numbering

### 4.1. Versioning Scheme

SignBridge shall use a structured numerical versioning scheme to track changes and revisions to project artifacts.

The version number consists of a major and minor component, separated by a period.

The following rules apply:

| Version        | Meaning                    | Example                                     |
| -------------- | -------------------------- | ------------------------------------------- |
| 0.1            | Initial draft              | First draft of a requirements document      |
| 0.2, 0.3, etc. | Subsequent draft revisions | Updates before formal approval              |
| 1.0            | First approved baseline    | Initial formally accepted version           |
| 1.1, 1.2, etc. | Minor approved revisions   | Small corrections or clarifications         |
| 2.0, 3.0, etc. | Major approved revisions   | Significant changes to an approved artifact |

### 4.2. Version Usage

Version numbers shall be applied consistently across all configuration item types, including documents, source code, database artifacts, datasets, and testing materials.

The following principles shall be followed:

- Newly created artifacts shall initially be assigned version `0.1`.
- Draft revisions shall increment the minor version number.
- After formal review and approval, the first approved baseline shall be assigned version `1.0`.
- Minor approved changes shall increment the minor version number.
- Significant approved changes shall increment the major version number.

Version updates must be recorded in the CI Register to maintain an accurate revision history.

### 4.3. Version and Date in Filenames

The version number and date shall be included in filenames to distinguish different revisions of the same artifact.

For example:

`SignBridge_TestCases_1.2_20260610.xlsx`

This filename represents version 1.2 of the SignBridge Test Cases artifact, updated on June 10, 2026.

When an artifact is revised, its filename shall reflect the new version number and corresponding update date.
