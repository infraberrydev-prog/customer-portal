# customer-portal

customer-portal //todo: update project description

## Prerequisites

Before you begin, ensure you have the following installed on your machine:

Docker

- [Docker Desktop Windows](https://docs.docker.com/desktop/install/windows-install/)
- [Docker Desktop Mac](https://docs.docker.com/desktop/install/mac-install/)

Packages

- [Node.js](https://nodejs.org/) | Node Version 21.5
- [npm](https://www.npmjs.com/) | npm (Node Package Manager) 10.5.0

Builder and Bundlers

- [vite](https://vitejs.dev/) | Vite 5.2.0

Web Library

- [ReactJS](https://react.dev/) | React JS 18.2
- [TypeScript](https://www.typescriptlang.org/) | TypeScript 5.2.2

HTTP Request, State and Data Managements

- [zustand](https://zustand-demo.pmnd.rs/) | Zustand 4.5.2
- [Axios](https://axios-http.com/docs/intro) | _TO BE IMPLEMENTED - once BE/API is final_
- [react-query](https://tanstack.com/query/latest) | _TO BE IMPLEMENTED - once BE/API is final_

Utility and Form Validators

- [react-hook-form](https://react-hook-form.com/) | react-hook-form 7.52.0
- [react-use](https://streamich.github.io/react-use/?path=/story/components-usekey--demo) | react-use 17.5.0
- [lodash](https://lodash.com/) | lodash 4.17.2
- [dayJS](https://day.js.org/) | DayJS 1.11

UI Library, Themes and Styling

- [ionic](https://ionicframework.com/) | ionic/react 8.0.0 _(capacitor.js, integration ready for native build)_
- [SASS](https://sass-lang.com/) | SASS 1.77

## Installation

1. Clone the customer-portal repository to your local machine:

```bash
git@gitlab.medilink.com.ph:philgood/web/customer-portal.git
```

2. Navigate to the project directory:

```bash
  cd customer-portal/apps/web
```

3. Install dependencies:

```bash
  npm install
```

## Configuration

Copy the .env.example file to a new file named .env:

```bash
  cp .env.example .env
```

Update the configuration in the .env file as needed. and ask for your project lead for it.

3.1. Navigate to the project directory:

```bash
  cd customer-portal
```

3.2. Run docker local copy

## Getting started

Start the development server using `Docker`:

#### Starting the Project for the First Time

```bash
    docker compose up --build
```

#### Starting the Project

```bash
    docker compose up
```

3.3 Check if containers are running

```bash
docker ps
```

Visit http://localhost:5001/ in your web browser to access the customer-portal application.

NOTE: make sure the path is under `customer-portal/apps/web` - before installing.

# Conventions

## I. Git

**Branching:**  
Branch Type: feature, bugfix, hotfix, refactor
`[branch type]` / `[Ticket number]` - `[short-title/description]`  
Ex: feature/PHILG-01-new-users

**Commit Messages:**  
`[Ticket Number ]` | `[Descriptions]`
Ex: PHILG-01 | API integration and new queries for users

**Pull / Merge Request:**

- Merging Request: should at-least have 1 approved reviewer

Tile: `[Ticket number]` | `[Title from JIRA ticket] `
Description: indicate the type of the change indicate the changes by adding concise description. And attach a sample screenshot or video

**Special Case:**

- Multiple related bugs or bugs with single Merged Request and branch  
  Title: PHILG-01-02-03 | Bug fixes for create, search and table pagination for user  
  Branching: bugfix/PHILG-01-02-03-users-fixes  
  Commt: should be separate commits for each ticket ex: git commit -m “PHILG-01 | fix the create of user” then another commits..

Ex:  
Title: PHILG-01 | Integrate and Create a query for new users  
Description:  
Feature:

- Users Integration and create a new query for getting the new user.
- added new service getNewUsers();

#

## II. Code Conventions

**Common / Global Components:**  
“MN” - initials of the company + `[NameOfComponent]` should be in StartCase, avoid destructing or shorthand of passing the props

MNSampleComponent = ({yourPropsName}) => {}

MNSampleComponent.jsx

`<MNSampleComponent yourPropsName={yourPropsName}/> `

#

**Non-Global/Specific Components:**  
Should be placed along under pages/ ex:  
AccountsAnalyticsTable - pages/Accounts/AccountsAnalytics/AccountsAnalyticsTable

#

**Constants Variables:**  
Anything hardcoded and not changing values.  
const THIS_IS_A_CONSTANT = {}

#

**Functions / Methods:**  
getNewUsers = () => {}  
handleSubmitUsers();

#

**Styles:**

- Custom Styles: use kebab cases for SASS and creating custom styles
- do not override library styles by accessing or targeting the classnames or id of the element
- Theme folder contains the index and variable for global css classes
- App.scss contains the Application UI level of styles

Global Styles: should contain “mn-” and should be declared in theme/index.scss  
Ex: “mn-primary-button”, “mn-statuses”

#

**Git + Development Flow:**

Development Phase:

1. Once sprint started, there will be a `sprint` branch | sprint/[projectName]-[sprintName]-[sprintName] ex: `sprint/pl2-1-apple`

- Sprint branch is from `Develop` branch

2. Branchout your `feature/`, `bugfix/`, `hotfix/`, etc, branch to current sprint branch
3. start development
4. create Merge request
5. Review
6. Deployment
7. QA
8. Done
9. Sprint Branch - can be use for Sprint Demo and Create/consolidating of Notes
10. Merge Sprint branch -> develop, Repeat.

#

## UAT Environment Deployment

1. Make sure all the changes/updates from `develop` branch is merge to `main` branch
2. don't forget to bump the version in `package.json`, `.gitlab-ci.yml` and `docket-compose.yml` NOTE: just edit the version,
3. from `main` branch create a `Merge Request` targeting to `aws_uat` branch and merge it
4. CI/CD will run and wait to finish
5. done - check the changes in uat

Note: if there's a new API endpoint or anything needed to add in environment config, edit the `.env.uat` file, `.env` and `.env.uat` files are mostly likely contains the same variables, differs in value only.

#

**Tips and Tricks:**

1. produce the UI and skeleton
2. analyze the flow of data, how data, states, props, and stores connected
3. create and ready the state data and store need for API integration
4. integrate the API
5. Test

#

Always KEEP in mind the **3M**:

Make it work - do the business logic and requirements

Make it right - do the global and best practices

Make it fast - refactor and optimize
