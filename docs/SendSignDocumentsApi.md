# .SendSignDocumentsApi

All URIs are relative to *https://api.pandadoc.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createDocumentSigningSession**](SendSignDocumentsApi.md#createDocumentSigningSession) | **POST** /public/v1/documents/{document_id}/session | Create Document Signing Session
[**sendDocument**](SendSignDocumentsApi.md#sendDocument) | **POST** /public/v1/documents/{document_id}/send | Send Document


# **createDocumentSigningSession**
> DocumentCreateLinkResponse createDocumentSigningSession(documentCreateLinkRequest)

Creates a document session for a recipient to view and sign a document.  Identify the recipient by exactly one of `recipient` (email) or `recipient_id`. Use `recipient_id` for recipients created without an email address. Passing both, or neither, returns a 400 error.  This endpoint has no `silent` parameter. To avoid sending notifications to the recipient, pass `silent: true` to [Send Document](https://developers.pandadoc.com/reference/send-document).  > 📘 How to create an Embedded Sign session > For more information on how to create an Embedded Sign session, see the [Embedded Signing](https://developers.pandadoc.com/docs/embedded-signing) documentation. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.SendSignDocumentsApi(configuration);

const body:pd_api.SendSignDocumentsApiCreateDocumentSigningSessionRequest = {
  // string | Specify document ID.
  documentId: "ZPeAfcpzr9aiVs5vqUf6jg",
  // DocumentCreateLinkRequest | Who the signing session is for. Send either the recipient\'s `recipient` email or `recipient_id` (pass exactly one) and, optionally, how long the session link stays valid (`lifetime`, in seconds; defaults to 3600). 
  documentCreateLinkRequest: {
    recipient: "josh@example.com",
    recipientId: "mCoyYw4MSDYCVFE5x5EdTH",
    lifetime: 900,
  },
};

apiInstance.createDocumentSigningSession(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentCreateLinkRequest** | **DocumentCreateLinkRequest**| Who the signing session is for. Send either the recipient\&#39;s &#x60;recipient&#x60; email or &#x60;recipient_id&#x60; (pass exactly one) and, optionally, how long the session link stays valid (&#x60;lifetime&#x60;, in seconds; defaults to 3600).  |
 **documentId** | [**string**] | Specify document ID. | defaults to undefined


### Return type

**DocumentCreateLinkResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | OK |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **sendDocument**
> DocumentSendResponse sendDocument(documentSendRequest)

> 🚧 Using the Sandbox Key >  > When you use a [sandbox API key](https://developers.pandadoc.com/reference/sandbox-key) during the free trial period, the sender and recipient email addresses must be from the same organisation (email domain).  ## Document State  - You can only send a document in the `document.draft` status. - After creating a new document, it usually retains a `document.uploaded` status for 3-5 seconds while the document syncs across PandaDoc servers. When the document is available for further API calls, it moves to the `document.draft` state. Use [Document Status](/reference/document-status) or [Webhooks](/reference/on-document-status-change) to check document status. - Moving a document to the `document.sent` status finalizes the document structure, before recipients can complete it. - If a template used for the document creation has an approval workflow turned on, the sent document moves to the `document.waiting_approval` status. Once the document is approved, you need to make the call again to move the document to `document.sent` status.  ## Send and Silence Notifications  - By default, PandaDoc sends a notification email to the recipient, as well as notifications the sender has configured. You may disable all notifications for recipients by passing `silent: true`. This is useful when you are using alternative delivery methods such as linking to the document or embedding the document. - The `silent: true` parameter disables sent, viewed, comment and completed document email notifications. \"Document Approval\" notification won\'t be affected by this parameter. - If you pass `silent: false`, the document is going to be delivered by email and/or SMS.   ![Example email. Branding can be changed in workspace settings](https://files.readme.io/cc5a03e-email2.png)  ## Select Approver from Group  If you have previously set up an approval workflow with selectable groups on the UI, you can select a particular approver from this group. Learn more about [selectable groups](https://support.pandadoc.com/en/articles/9714799-approval-workflow#h_01H4GNY5GSGG38BPYY46XV7GB4).   To set an approver, we recommend to follow these steps:  1. Run the [Document Details](https://developers.pandadoc.com/reference/details-document) request. 2. Copy the `steps` part from the `approval_execution` section of the response into the `selected_approvers` field of the Send Document payload. 3. Modify your payload according to business needs: set `is_selected` to true for one approver.  > 📘 **Note**: You can change the selected approver only if you revert your document back to the `document.draft` status. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.SendSignDocumentsApi(configuration);

const body:pd_api.SendSignDocumentsApiSendDocumentRequest = {
  // string | Specify document ID. 
  documentId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // DocumentSendRequest | Options applied when sending the document, such as the email subject and message, the sender, whether recipients are notified (`silent`), and — for documents with an approval workflow — the selected approvers. 
  documentSendRequest: {
    message: "Hello! This document was sent from the PandaDoc API",
    subject: "Please check this test API document from PandaDoc",
    silent: true,
    sender: {
      membershipId: "QMDSzwabfFzTgjW6KijHyu",
      email: "john.doe@example.com",
    },
    forwardingSettings: {
      forwardingAllowed: true,
      forwardingWithReassigningAllowed: true,
    },
    replyTo: "john.doe@example.com",
    selectedApprovers: {
      steps: [
        {
          id: "LzWmancTxrgfTMpsJP9Eqd",
          group: {
            id: "op9MA75HygJHiV4aeVHXCH",
            type: "selectable",
            assignees: [
              {
                user: "tpBLrk3vJoLggypMSRt92i",
                isSelected: true,
              },
            ],
          },
        },
      ],
    },
  },
};

apiInstance.sendDocument(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentSendRequest** | **DocumentSendRequest**| Options applied when sending the document, such as the email subject and message, the sender, whether recipients are notified (&#x60;silent&#x60;), and — for documents with an approval workflow — the selected approvers.  |
 **documentId** | [**string**] | Specify document ID.  | defaults to undefined


### Return type

**DocumentSendResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**409** | Conflict |  -  |
**423** | Document is locked for editing |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

