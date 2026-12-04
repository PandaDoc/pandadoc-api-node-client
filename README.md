# The Official PandaDoc Node client SDK
PandaDoc SDK spans a broad range of functionality to help you build incredible documents automation experiences inside your product.

## Docs
- [Official public API documentation](https://developers.pandadoc.com/reference/about)

## Requirements
Node >= 12

## Installation
From package manager:
```sh
npm install pandadoc-node-client
```

Or directly from the repository:
```sh
npm install git+https://github.com/PandaDoc/pandadoc-api-node-client.git
```

## Getting Started

```typescript
import * as pd_api from "pandadoc-node-client";

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);

const apiInstance = new pd_api.TemplatesApi(configuration);

apiInstance.listTemplates({ deleted: false, tag: ["doe-inc-proposals"] }).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```

## Authorization
### apiKey
- **Type**: API key
- **API key parameter name**: Authorization
- **Location**: HTTP header

### oauth2
- **Type**: OAuth
- **Flow**: accessCode
- **Authorization URL**: https://app.pandadoc.com/oauth2/authorize
- **Scopes**:
 - **read**: View templates and document details.
 - **write**: Create, send, delete, and download documents.
 - **read write**: Request both (replaces deprecated `read+write`).

## Examples
- [Create and send document from a template](https://github.com/PandaDoc/pandadoc-api-node-client/blob/main/examples/createDocumentFromPandadocTemplateAndSend.ts)
- [Create and send document from the pdf url](https://github.com/PandaDoc/pandadoc-api-node-client/blob/main/examples/createDocumentFromPdfUrlAndSend.ts)

### Documentation for API Endpoints
All URIs are relative to *https://api.pandadoc.com*

Class | Method | HTTP request | Description
------------ | ------------- | ------------- | -------------
*APILogsApi* | [**detailsLog**](APILogsApi.md#detailslog) | **GET** /public/v1/logs/{log_id} | Get Legacy API Log Details
*APILogsApi* | [**detailsLogV2**](APILogsApi.md#detailslogv2) | **GET** /public/v2/logs/{log_id} | Get API Log Details
*APILogsApi* | [**listLogs**](APILogsApi.md#listlogs) | **GET** /public/v1/logs | List Legacy API Logs
*APILogsApi* | [**listLogsV2**](APILogsApi.md#listlogsv2) | **GET** /public/v2/logs | List API Logs
*CommunicationPreferencesApi* | [**listRecentSmsOptOuts**](CommunicationPreferencesApi.md#listrecentsmsoptouts) | **GET** /public/v1/sms-opt-outs | List Recent SMS Opt-Outs
*ContactsApi* | [**createContact**](ContactsApi.md#createcontact) | **POST** /public/v1/contacts | Create contact
*ContactsApi* | [**deleteContact**](ContactsApi.md#deletecontact) | **DELETE** /public/v1/contacts/{contact_id} | Delete Contact
*ContactsApi* | [**detailsContact**](ContactsApi.md#detailscontact) | **GET** /public/v1/contacts/{contact_id} | Get Contact Details
*ContactsApi* | [**listContacts**](ContactsApi.md#listcontacts) | **GET** /public/v1/contacts | List contacts
*ContactsApi* | [**updateContact**](ContactsApi.md#updatecontact) | **PATCH** /public/v1/contacts/{contact_id} | Update Contact
*ContentLibraryItemsApi* | [**createContentLibraryItem**](ContentLibraryItemsApi.md#createcontentlibraryitem) | **POST** /public/v1/content-library-items | Create Content Library Item
*ContentLibraryItemsApi* | [**createContentLibraryItemFromUpload**](ContentLibraryItemsApi.md#createcontentlibraryitemfromupload) | **POST** /public/v1/content-library-items?upload | Create Content Library Item from File Upload
*ContentLibraryItemsApi* | [**detailsContentLibraryItem**](ContentLibraryItemsApi.md#detailscontentlibraryitem) | **GET** /public/v1/content-library-items/{content_library_item_id}/details | Get Content Library Item Details
*ContentLibraryItemsApi* | [**listContentLibraryItems**](ContentLibraryItemsApi.md#listcontentlibraryitems) | **GET** /public/v1/content-library-items | List Content Library Item
*ContentLibraryItemsApi* | [**statusContentLibraryItem**](ContentLibraryItemsApi.md#statuscontentlibraryitem) | **GET** /public/v1/content-library-items/{content_library_item_id} | Content Library Item Status
*CreateDocumentsApi* | [**createDocument**](CreateDocumentsApi.md#createdocument) | **POST** /public/v1/documents | Create Document
*CreateDocumentsApi* | [**createDocumentFromUpload**](CreateDocumentsApi.md#createdocumentfromupload) | **POST** /public/v1/documents?upload | Create Document from File Upload
*DeleteDocumentsApi* | [**bulkDeleteDocuments**](DeleteDocumentsApi.md#bulkdeletedocuments) | **DELETE** /public/v1/documents | Delete documents (bulk)
*DeleteDocumentsApi* | [**deleteDocument**](DeleteDocumentsApi.md#deletedocument) | **DELETE** /public/v1/documents/{document_id} | Delete Document
*DocumentAttachmentsApi* | [**createDocumentAttachment**](DocumentAttachmentsApi.md#createdocumentattachment) | **POST** /public/v1/documents/{document_id}/attachments | Create Document Attachment
*DocumentAttachmentsApi* | [**createDocumentAttachmentFromUpload**](DocumentAttachmentsApi.md#createdocumentattachmentfromupload) | **POST** /public/v1/documents/{document_id}/attachments?upload | Create Document Attachment From Upload
*DocumentAttachmentsApi* | [**deleteDocumentAttachment**](DocumentAttachmentsApi.md#deletedocumentattachment) | **DELETE** /public/v1/documents/{document_id}/attachments/{attachment_id} | Delete Document Attachment
*DocumentAttachmentsApi* | [**detailsDocumentAttachment**](DocumentAttachmentsApi.md#detailsdocumentattachment) | **GET** /public/v1/documents/{document_id}/attachments/{attachment_id} | Get Document Attachment Details
*DocumentAttachmentsApi* | [**downloadDocumentAttachment**](DocumentAttachmentsApi.md#downloaddocumentattachment) | **GET** /public/v1/documents/{document_id}/attachments/{attachment_id}/download | Download Document Attachment
*DocumentAttachmentsApi* | [**listDocumentAttachments**](DocumentAttachmentsApi.md#listdocumentattachments) | **GET** /public/v1/documents/{document_id}/attachments | List Document Attachments
*DocumentAuditTrailApi* | [**listDocumentAuditTrail**](DocumentAuditTrailApi.md#listdocumentaudittrail) | **GET** /public/v2/documents/{document_id}/audit-trail | List Document Audit Trail
*DocumentDownloadAndExportApi* | [**createExportDocxTask**](DocumentDownloadAndExportApi.md#createexportdocxtask) | **POST** /public/beta/documents/{document_id}/docx-export-tasks | [Beta] Create DOCX Export Task
*DocumentDownloadAndExportApi* | [**detailsDocxExportTask**](DocumentDownloadAndExportApi.md#detailsdocxexporttask) | **GET** /public/beta/documents/{document_id}/docx-export-tasks/{task_id} | [Beta] Get DOCX Export Task
*DocumentDownloadAndExportApi* | [**downloadDocument**](DocumentDownloadAndExportApi.md#downloaddocument) | **GET** /public/v1/documents/{document_id}/download | Download Document
*DocumentDownloadAndExportApi* | [**downloadProtectedDocument**](DocumentDownloadAndExportApi.md#downloadprotecteddocument) | **GET** /public/v1/documents/{document_id}/download-protected | Download Protected Document
*DocumentEditingApi* | [**appendContentLibraryItemToDocument**](DocumentEditingApi.md#appendcontentlibraryitemtodocument) | **POST** /public/v1/documents/{document_id}/append-content-library-item | Append Content Library Item to a document
*DocumentEditingApi* | [**createDocumentEditingSession**](DocumentEditingApi.md#createdocumenteditingsession) | **POST** /public/v1/documents/{document_id}/editing-sessions | Create Document Editing Session 
*DocumentEditingApi* | [**updateDocument**](DocumentEditingApi.md#updatedocument) | **PATCH** /public/v1/documents/{document_id} | Update Document
*DocumentFieldsApi* | [**createDocumentFields**](DocumentFieldsApi.md#createdocumentfields) | **POST** /public/v1/documents/{document_id}/fields | Create Document Fields
*DocumentFieldsApi* | [**listDocumentFields**](DocumentFieldsApi.md#listdocumentfields) | **GET** /public/v1/documents/{document_id}/fields | List Document Fields
*DocumentFieldsApi* | [**updateDocumentFieldsAssignment**](DocumentFieldsApi.md#updatedocumentfieldsassignment) | **PATCH** /public/v1/documents/{document_id}/fields | Update Document Fields Assignment
*DocumentFoldersApi* | [**createDocumentFolder**](DocumentFoldersApi.md#createdocumentfolder) | **POST** /public/v1/documents/folders | Create Document Folder
*DocumentFoldersApi* | [**listDocumentFolders**](DocumentFoldersApi.md#listdocumentfolders) | **GET** /public/v1/documents/folders | List Document Folders
*DocumentFoldersApi* | [**moveDocumentToFolder**](DocumentFoldersApi.md#movedocumenttofolder) | **POST** /public/v1/documents/{document_id}/move-to-folder/{folder_id} | Move Document to Folder
*DocumentFoldersApi* | [**updateDocumentFolder**](DocumentFoldersApi.md#updatedocumentfolder) | **PUT** /public/v1/documents/folders/{folder_id} | Update Document Folder
*DocumentLinkToCRMApi* | [**createDocumentLinkedObject**](DocumentLinkToCRMApi.md#createdocumentlinkedobject) | **POST** /public/v1/documents/{document_id}/linked-objects | Create Document Linked Object
*DocumentLinkToCRMApi* | [**deleteDocumentLinkedObject**](DocumentLinkToCRMApi.md#deletedocumentlinkedobject) | **DELETE** /public/v1/documents/{document_id}/linked-objects/{linked_object_id} | Delete Document Linked Object
*DocumentLinkToCRMApi* | [**listDocumentLinkedObjects**](DocumentLinkToCRMApi.md#listdocumentlinkedobjects) | **GET** /public/v1/documents/{document_id}/linked-objects | List Document Linked Objects
*DocumentLinkToCRMApi* | [**listDocumentsByLinkedObject**](DocumentLinkToCRMApi.md#listdocumentsbylinkedobject) | **GET** /public/v1/documents/linked-objects | List Documents by Linked Object
*DocumentLinkToCRMApi* | [**refreshDocumentLinkedObject**](DocumentLinkToCRMApi.md#refreshdocumentlinkedobject) | **POST** /public/v1/documents/{document_id}/linked-objects/{linked_object_id}/refresh | Refresh Document from Linked Object
*DocumentOwnershipApi* | [**transferAllDocumentsOwnership**](DocumentOwnershipApi.md#transferalldocumentsownership) | **PATCH** /public/v1/documents/ownership | Transfer All Documents Ownership
*DocumentOwnershipApi* | [**transferDocumentOwnership**](DocumentOwnershipApi.md#transferdocumentownership) | **PATCH** /public/v1/documents/{document_id}/ownership | Transfer Document Ownership
*DocumentRecipientsApi* | [**createDocumentRecipient**](DocumentRecipientsApi.md#createdocumentrecipient) | **POST** /public/v1/documents/{document_id}/recipients | Add Document Recipient
*DocumentRecipientsApi* | [**deleteDocumentRecipient**](DocumentRecipientsApi.md#deletedocumentrecipient) | **DELETE** /public/v1/documents/{document_id}/recipients/{recipient_id} | Delete Document Recipient
*DocumentRecipientsApi* | [**reassignDocumentRecipient**](DocumentRecipientsApi.md#reassigndocumentrecipient) | **POST** /public/v1/documents/{document_id}/recipients/{recipient_id}/reassign | Reassign Document Recipient
*DocumentRecipientsApi* | [**updateDocumentRecipient**](DocumentRecipientsApi.md#updatedocumentrecipient) | **PATCH** /public/v1/documents/{document_id}/recipients/recipient/{recipient_id} | Update Document Recipient
*DocumentRemindersApi* | [**createManualReminder**](DocumentRemindersApi.md#createmanualreminder) | **POST** /public/v1/documents/{document_id}/send-reminder | Send Manual Reminder
*DocumentRemindersApi* | [**getDocumentAutoReminderSettings**](DocumentRemindersApi.md#getdocumentautoremindersettings) | **GET** /public/v1/documents/{document_id}/auto-reminders | Get Document Auto Reminder Settings
*DocumentRemindersApi* | [**statusDocumentAutoReminder**](DocumentRemindersApi.md#statusdocumentautoreminder) | **GET** /public/v1/documents/{document_id}/auto-reminders/status | Document Auto Reminder Status
*DocumentRemindersApi* | [**updateDocumentAutoReminderSettings**](DocumentRemindersApi.md#updatedocumentautoremindersettings) | **PATCH** /public/v1/documents/{document_id}/auto-reminders | Update Document Auto Reminder Settings
*DocumentSectionsApi* | [**createDocumentSection**](DocumentSectionsApi.md#createdocumentsection) | **POST** /public/v1/documents/{document_id}/sections/uploads | Create Document Section
*DocumentSectionsApi* | [**createDocumentSectionFromUpload**](DocumentSectionsApi.md#createdocumentsectionfromupload) | **POST** /public/v1/documents/{document_id}/sections/uploads?upload | Create Document Section from File Upload
*DocumentSectionsApi* | [**deleteDocumentSection**](DocumentSectionsApi.md#deletedocumentsection) | **DELETE** /public/v1/documents/{document_id}/sections/{section_id} | Delete Document Section
*DocumentSectionsApi* | [**detailsDocumentSection**](DocumentSectionsApi.md#detailsdocumentsection) | **GET** /public/v1/documents/{document_id}/sections/{section_id} | Document Section Details
*DocumentSectionsApi* | [**listDocumentSections**](DocumentSectionsApi.md#listdocumentsections) | **GET** /public/v1/documents/{document_id}/sections | List Document Sections
*DocumentSectionsApi* | [**statusDocumentSectionUpload**](DocumentSectionsApi.md#statusdocumentsectionupload) | **GET** /public/v1/documents/{document_id}/sections/uploads/{upload_id} | Get Document Section Upload Status
*DocumentSettingsApi* | [**getDocumentSettings**](DocumentSettingsApi.md#getdocumentsettings) | **GET** /public/v2/documents/{document_id}/settings | Get Document Settings
*DocumentSettingsApi* | [**updateDocumentSettings**](DocumentSettingsApi.md#updatedocumentsettings) | **PATCH** /public/v2/documents/{document_id}/settings | Update Document Settings
*FormsApi* | [**listForms**](FormsApi.md#listforms) | **GET** /public/v1/forms | List Forms
*ManageDocumentStatusApi* | [**revertDocumentToDraft**](ManageDocumentStatusApi.md#revertdocumenttodraft) | **POST** /public/v1/documents/{document_id}/draft | Move Document to Draft
*ManageDocumentStatusApi* | [**updateDocumentStatus**](ManageDocumentStatusApi.md#updatedocumentstatus) | **PATCH** /public/v1/documents/{document_id}/status | Update Document Status
*ManageDocumentStatusApi* | [**updateDocumentStatusWithUpload**](ManageDocumentStatusApi.md#updatedocumentstatuswithupload) | **PATCH** /public/v1/documents/{document_id}/status?upload | Update Document Status with Upload
*MembersApi* | [**createMember**](MembersApi.md#createmember) | **POST** /public/v1/workspaces/{workspace_id}/members | Create Workspace Member
*MembersApi* | [**createMemberToken**](MembersApi.md#createmembertoken) | **POST** /public/v1/members/{member_id}/token | Create Member Token
*MembersApi* | [**deleteMember**](MembersApi.md#deletemember) | **DELETE** /public/v1/workspaces/{workspace_id}/members/{member_id} | Delete Workspace Member
*MembersApi* | [**detailsCurrentMember**](MembersApi.md#detailscurrentmember) | **GET** /public/v1/members/current | Get Current Member Details
*MembersApi* | [**detailsMember**](MembersApi.md#detailsmember) | **GET** /public/v1/members/{member_id} | Get Member Details
*MembersApi* | [**listMembers**](MembersApi.md#listmembers) | **GET** /public/v1/members | List Members
*MembersApi* | [**updateMemberRole**](MembersApi.md#updatememberrole) | **PATCH** /public/v1/workspaces/{workspace_id}/members/{member_id}/role | Update Workspace Member Role
*NotaryApi* | [**createNotarizationRequest**](NotaryApi.md#createnotarizationrequest) | **POST** /public/v2/notary/notarization-requests | Create Notarization Request
*NotaryApi* | [**deleteNotarizationRequest**](NotaryApi.md#deletenotarizationrequest) | **DELETE** /public/v2/notary/notarization-requests/{session_request_id} | Delete Notarization Request
*NotaryApi* | [**detailsNotarizationRequest**](NotaryApi.md#detailsnotarizationrequest) | **GET** /public/v2/notary/notarization-requests/{session_request_id} | Get Notarization Request Details
*NotaryApi* | [**listNotaries**](NotaryApi.md#listnotaries) | **GET** /public/v2/notary/notaries | List Notaries
*NotaryApi* | [**listNotarizationRequests**](NotaryApi.md#listnotarizationrequests) | **GET** /public/v2/notary/notarization-requests | List Notarization Requests
*ProductCatalogApi* | [**createCatalogItem**](ProductCatalogApi.md#createcatalogitem) | **POST** /public/v2/product-catalog/items | Create Catalog Item
*ProductCatalogApi* | [**deleteCatalogItem**](ProductCatalogApi.md#deletecatalogitem) | **DELETE** /public/v2/product-catalog/items/{item_uuid} | Delete Catalog Item
*ProductCatalogApi* | [**getCatalogItem**](ProductCatalogApi.md#getcatalogitem) | **GET** /public/v2/product-catalog/items/{item_uuid} | Catalog Item Details
*ProductCatalogApi* | [**searchCatalogItems**](ProductCatalogApi.md#searchcatalogitems) | **GET** /public/v2/product-catalog/items/search | Search Catalog Items
*ProductCatalogApi* | [**updateCatalogItem**](ProductCatalogApi.md#updatecatalogitem) | **PATCH** /public/v2/product-catalog/items/{item_uuid} | Update Catalog Item
*QuotesApi* | [**batchUpdateQuotes**](QuotesApi.md#batchupdatequotes) | **PATCH** /public/v1/documents/{document_id}/quotes | [Beta] Update Multiple Quotes
*QuotesApi* | [**updateQuote**](QuotesApi.md#updatequote) | **PUT** /public/v1/documents/{document_id}/quotes/{quote_id} | Quote update
*RetrieveDocumentsDetailsApi* | [**detailsDocument**](RetrieveDocumentsDetailsApi.md#detailsdocument) | **GET** /public/v1/documents/{document_id}/details | Get Document Details
*RetrieveDocumentsDetailsApi* | [**getDocumentEsignDisclosure**](RetrieveDocumentsDetailsApi.md#getdocumentesigndisclosure) | **GET** /public/v1/documents/{document_id}/esign-disclosure | Document eSign disclosure
*RetrieveDocumentsDetailsApi* | [**listDocuments**](RetrieveDocumentsDetailsApi.md#listdocuments) | **GET** /public/v1/documents | List Documents
*RetrieveDocumentsDetailsApi* | [**statusDocument**](RetrieveDocumentsDetailsApi.md#statusdocument) | **GET** /public/v1/documents/{document_id} | Get Document Status
*SendSignDocumentsApi* | [**createDocumentSigningSession**](SendSignDocumentsApi.md#createdocumentsigningsession) | **POST** /public/v1/documents/{document_id}/session | Create Document Signing Session
*SendSignDocumentsApi* | [**sendDocument**](SendSignDocumentsApi.md#senddocument) | **POST** /public/v1/documents/{document_id}/send | Send Document
*TemplateApprovalWorkflowsApi* | [**getTemplateApprovalWorkflow**](TemplateApprovalWorkflowsApi.md#gettemplateapprovalworkflow) | **GET** /public/beta/templates/{template_id}/approval-workflow | [Beta] Get Template Approval Workflow
*TemplateApprovalWorkflowsApi* | [**updateTemplateApprovalWorkflow**](TemplateApprovalWorkflowsApi.md#updatetemplateapprovalworkflow) | **PUT** /public/beta/templates/{template_id}/approval-workflow | [Beta] Update Template Approval Workflow
*TemplateFoldersApi* | [**createTemplateFolder**](TemplateFoldersApi.md#createtemplatefolder) | **POST** /public/v1/templates/folders | Create Template Folder
*TemplateFoldersApi* | [**listTemplateFolders**](TemplateFoldersApi.md#listtemplatefolders) | **GET** /public/v1/templates/folders | List Template Folders
*TemplateFoldersApi* | [**updateTemplateFolder**](TemplateFoldersApi.md#updatetemplatefolder) | **PUT** /public/v1/templates/folders/{folder_id} | Update Template Folder
*TemplateSettingsApi* | [**getTemplateSettings**](TemplateSettingsApi.md#gettemplatesettings) | **GET** /public/v2/templates/{template_id}/settings | Get Template Settings
*TemplateSettingsApi* | [**getTemplateShares**](TemplateSettingsApi.md#gettemplateshares) | **GET** /public/v1/templates/{template_id}/shares | Get Template Sharing Settings
*TemplateSettingsApi* | [**updateTemplateSettings**](TemplateSettingsApi.md#updatetemplatesettings) | **PATCH** /public/v2/templates/{template_id}/settings | Update Template Settings
*TemplateSettingsApi* | [**updateTemplateSharingSettings**](TemplateSettingsApi.md#updatetemplatesharingsettings) | **PUT** /public/v1/templates/{template_id}/shares | Update Template Sharing Settings
*TemplatesApi* | [**createTemplate**](TemplatesApi.md#createtemplate) | **POST** /public/v1/templates | Create Template
*TemplatesApi* | [**createTemplateEditingSession**](TemplatesApi.md#createtemplateeditingsession) | **POST** /public/v1/templates/{template_id}/editing-sessions | Create Template Editing Session 
*TemplatesApi* | [**createTemplateFromUpload**](TemplatesApi.md#createtemplatefromupload) | **POST** /public/v1/templates?upload | Create Template from File Upload
*TemplatesApi* | [**deleteTemplate**](TemplatesApi.md#deletetemplate) | **DELETE** /public/v1/templates/{template_id} | Delete Template
*TemplatesApi* | [**detailsTemplate**](TemplatesApi.md#detailstemplate) | **GET** /public/v1/templates/{template_id}/details | Template Details
*TemplatesApi* | [**duplicateTemplate**](TemplatesApi.md#duplicatetemplate) | **POST** /public/v1/templates/{template_id}/duplicate | Duplicate Template
*TemplatesApi* | [**listTemplates**](TemplatesApi.md#listtemplates) | **GET** /public/v1/templates | List Templates
*TemplatesApi* | [**statusTemplate**](TemplatesApi.md#statustemplate) | **GET** /public/v1/templates/{template_id} | Template Status
*TemplatesApi* | [**updateTemplate**](TemplatesApi.md#updatetemplate) | **PATCH** /public/v1/templates/{template_id} | Update Template
*UsersApi* | [**createAccessToken**](UsersApi.md#createaccesstoken) | **POST** /oauth2/access_token | Create Access Token
*UsersApi* | [**createApiKey**](UsersApi.md#createapikey) | **POST** /public/v1/workspaces/{workspace_id}/api-keys | Create API Key
*UsersApi* | [**createUser**](UsersApi.md#createuser) | **POST** /public/v1/users | Create User
*UsersApi* | [**createWorkspace**](UsersApi.md#createworkspace) | **POST** /public/v1/workspaces | Create Workspace
*UsersApi* | [**deactivateWorkspace**](UsersApi.md#deactivateworkspace) | **POST** /public/v1/workspaces/{workspace_id}/deactivate | Deactivate Workspace
*UsersApi* | [**detailsUser**](UsersApi.md#detailsuser) | **GET** /public/v1/users/{user_id} | Get User Details
*UsersApi* | [**listUsers**](UsersApi.md#listusers) | **GET** /public/v1/users | List Users
*UsersApi* | [**listWorkspaces**](UsersApi.md#listworkspaces) | **GET** /public/v1/workspaces | List Workspaces
*UsersApi* | [**updateWorkspace**](UsersApi.md#updateworkspace) | **PATCH** /public/beta/workspaces/{workspace_id} | [Beta] Update Workspace
*WebhookEventsApi* | [**detailsWebhookEvent**](WebhookEventsApi.md#detailswebhookevent) | **GET** /public/v1/webhook-events/{webhook_event_id} | Webhook Event Details
*WebhookEventsApi* | [**listWebhookEvents**](WebhookEventsApi.md#listwebhookevents) | **GET** /public/v1/webhook-events | List Webhook Events
*WebhookSubscriptionsApi* | [**createWebhookSubscription**](WebhookSubscriptionsApi.md#createwebhooksubscription) | **POST** /public/v1/webhook-subscriptions | Create Webhook Subscription
*WebhookSubscriptionsApi* | [**deleteWebhookSubscription**](WebhookSubscriptionsApi.md#deletewebhooksubscription) | **DELETE** /public/v1/webhook-subscriptions/{webhook_subscription_id} | Delete Webhook Subscription
*WebhookSubscriptionsApi* | [**detailsWebhookSubscription**](WebhookSubscriptionsApi.md#detailswebhooksubscription) | **GET** /public/v1/webhook-subscriptions/{webhook_subscription_id} | Get Webhook Subscription Details
*WebhookSubscriptionsApi* | [**listWebhookSubscriptions**](WebhookSubscriptionsApi.md#listwebhooksubscriptions) | **GET** /public/v1/webhook-subscriptions | List Webhook Subscriptions
*WebhookSubscriptionsApi* | [**updateWebhookSubscription**](WebhookSubscriptionsApi.md#updatewebhooksubscription) | **PATCH** /public/v1/webhook-subscriptions/{webhook_subscription_id} | Update Webhook Subscription
*WebhookSubscriptionsApi* | [**updateWebhookSubscriptionSharedKey**](WebhookSubscriptionsApi.md#updatewebhooksubscriptionsharedkey) | **PATCH** /public/v1/webhook-subscriptions/{webhook_subscription_id}/shared-key | Update Webhook Subscription Shared Key
*WorkspacePrivacySettingsApi* | [**getWorkspacePrivacySettings**](WorkspacePrivacySettingsApi.md#getworkspaceprivacysettings) | **GET** /public/beta/privacy-settings/workspaces/{workspace_id} | [Beta] Workspace Privacy Settings Details
*WorkspacePrivacySettingsApi* | [**updateWorkspacePrivacySettings**](WorkspacePrivacySettingsApi.md#updateworkspaceprivacysettings) | **PATCH** /public/beta/privacy-settings/workspaces/{workspace_id} | [Beta] Update Workspace Privacy Settings


## License
SDK is licensed under the [MIT License](https://github.com/PandaDoc/pandadoc-api-node-client/blob/main/LICENSE).
