const tableNames = [
    "applications_latest",
    "application_events_latest",
    "application_lead_providers_latest",
    "participant_outcomes_latest",
    "institutions_latest",
    "schools_latest",
    "declarations_latest",
    "lead_providers_latest",
    "courses_latest",
    "course_cohorts_latest",
    "cohorts_latest",
    "schedules_latest",
    "course_cohort_providers_latest",
    "delivery_partners_latest",
    "delivery_partnerships_latest",
    "registration_interests_latest",
    "users_latest",
    "users_version",
    "teachers_latest",
    "teachers_version",
    "milestones_latest",
    "session_details",
    "events",
    "persist_api_request"
];

tableNames.forEach(tableName => {
    declare({
        database: "ecf-bq",
        schema: "dfe_analytics_dataform",
        name: tableName + "_tte"
    });
});

declare({
        database: "ecf-bq",
        schema: "dfe_analytics_dataform",
        name: "tte_entity_field_updates"
    });