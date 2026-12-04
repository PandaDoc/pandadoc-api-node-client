# .DocumentEditingApi

All URIs are relative to *https://api.pandadoc.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**appendContentLibraryItemToDocument**](DocumentEditingApi.md#appendContentLibraryItemToDocument) | **POST** /public/v1/documents/{document_id}/append-content-library-item | Append Content Library Item to a document
[**createDocumentEditingSession**](DocumentEditingApi.md#createDocumentEditingSession) | **POST** /public/v1/documents/{document_id}/editing-sessions | Create Document Editing Session 
[**updateDocument**](DocumentEditingApi.md#updateDocument) | **PATCH** /public/v1/documents/{document_id} | Update Document


# **appendContentLibraryItemToDocument**
> DocumentAppendCLIDataResponse appendContentLibraryItemToDocument(documentAppendCLIDataRequest)

Appends a Content Library Item (CLI) to a document and provides a name mapping for its content blocks.

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentEditingApi(configuration);

const body:pd_api.DocumentEditingApiAppendContentLibraryItemToDocumentRequest = {
  // string | Specify document ID. 
  documentId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // DocumentAppendCLIDataRequest | The Content Library Item to append and optional page renames. The `cli.id` points to the Content Library Item; each entry in `cli.pages` renames one of its pages in the document. 
  documentAppendCLIDataRequest: {
    cli: {
      id: "QYCPtavst3DqqBK72ZRtbF",
      pages: [
        {
          index: 1,
          name: "Page 1",
        },
      ],
    },
  },
};

apiInstance.appendContentLibraryItemToDocument(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentAppendCLIDataRequest** | **DocumentAppendCLIDataRequest**| The Content Library Item to append and optional page renames. The &#x60;cli.id&#x60; points to the Content Library Item; each entry in &#x60;cli.pages&#x60; renames one of its pages in the document.  |
 **documentId** | [**string**] | Specify document ID.  | defaults to undefined


### Return type

**DocumentAppendCLIDataResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | OK |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**409** | Conflict |  -  |
**423** | Document is locked for editing |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createDocumentEditingSession**
> DocumentEditingSessionCreateResponse createDocumentEditingSession(editingSessionRequest)

Creates a new editing session for the Embedded Editor. The response includes an E-Token, which is required to open the document.  > 🚧 **Important:** The Embedded Editor can only open documents that have a `draft` status.  #### Limitations  - **Single Active Session per User-Document Pair**    Only one editing session can be active at a time for a specific user and document. Creating a new session for the same user-document pair will automatically invalidate the previous one.  - **Weekly Session Cap**    A maximum of **250** editing sessions can be created for a single document per week. Any attempt to exceed this limit will result in a `403 Forbidden` error. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentEditingApi(configuration);

const body:pd_api.DocumentEditingApiCreateDocumentEditingSessionRequest = {
  // string | Specify document ID. 
  documentId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // EditingSessionRequest | The user the editing session is created for. `email` is required; `lifetime` sets how long the returned E-Token stays valid, in seconds (60–86400, defaults to 3600). 
  editingSessionRequest: {
    email: "john.doe@pandadoc.com",
    lifetime: 3600,
  },
};

apiInstance.createDocumentEditingSession(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **editingSessionRequest** | **EditingSessionRequest**| The user the editing session is created for. &#x60;email&#x60; is required; &#x60;lifetime&#x60; sets how long the returned E-Token stays valid, in seconds (60–86400, defaults to 3600).  |
 **documentId** | [**string**] | Specify document ID.  | defaults to undefined


### Return type

**DocumentEditingSessionCreateResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Document Editing Session created |  -  |
**400** | Bad request |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateDocument**
> void updateDocument(documentUpdateRequest)

Use the PATCH method to update a PandaDoc document.  > 🚧 Document status >  > You can only update a document in the Draft status (`document.draft`).  >  > After creating a new document, it usually retains a `document.uploaded` status for 3-5 seconds while the document syncs across PandaDoc servers. When the document is available for further API calls, the document moves to the `document.draft` state. Use [Document Status](https://developers.pandadoc.com/reference/status-document) or Webhooks to check document status. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentEditingApi(configuration);

const body:pd_api.DocumentEditingApiUpdateDocumentRequest = {
  // string | Specify document ID.
  documentId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // DocumentUpdateRequest | Document fields to update. Only the properties you send are changed — for example, send `texts` to update text blocks, or `fields` to update field values. 
  documentUpdateRequest: {
    name: "Contract",
    recipients: [
      null,
    ],
    fields: {
      "key": {
        value: null,
      },
    },
    tokens: [
      {
        name: "Client.CompanyName",
        value: "PandaDoc",
      },
    ],
    tags: ["updated_via_api","test_document"],
    metadata: {},
    pricingTables: [
      {
        name: "Pricing Table 1",
        dataMerge: true,
        options: {},
        sections: [
          {
            title: "Sample Section",
            _default: true,
            multichoiceEnabled: false,
            rows: [
              {
                options: {
                  qtyEditable: true,
                  optionalSelected: true,
                  optional: true,
                },
                data: ,
                customFields: {},
              },
            ],
          },
        ],
      },
    ],
    tables: [
      {
        name: "name_example",
        data: {
          sections: [
            {
              header: [
                {
                  text: "text_example",
                  colSpan: 1,
                  rowSpan: 1,
                },
              ],
              rows: [
                [
                  {
                    text: "text_example",
                    colSpan: 1,
                    rowSpan: 1,
                  },
                ],
              ],
            },
          ],
        },
      },
    ],
    images: [
      {
        urls: ["https://s3.amazonaws.com/pd-static-content/public-docs/pandadoc-panda-bear.png"],
        name: "Image 1",
      },
    ],
    texts: [
      {
        name: "Legal Terms Section",
        data: `## Terms of Service
This document outlines the terms and conditions.
- **Acceptance:** By using our service, you agree to these terms.
- **Changes:** We may update these terms at any time.
`,
      },
    ],
  },
};

apiInstance.updateDocument(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentUpdateRequest** | **DocumentUpdateRequest**| Document fields to update. Only the properties you send are changed — for example, send &#x60;texts&#x60; to update text blocks, or &#x60;fields&#x60; to update field values.  |
 **documentId** | [**string**] | Specify document ID. | defaults to undefined


### Return type

**void**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**204** | No content |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**409** | Conflict |  -  |
**423** | Document is locked for editing |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

