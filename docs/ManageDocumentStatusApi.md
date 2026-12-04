# .ManageDocumentStatusApi

All URIs are relative to *https://api.pandadoc.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**revertDocumentToDraft**](ManageDocumentStatusApi.md#revertDocumentToDraft) | **POST** /public/v1/documents/{document_id}/draft | Move Document to Draft
[**updateDocumentStatus**](ManageDocumentStatusApi.md#updateDocumentStatus) | **PATCH** /public/v1/documents/{document_id}/status | Update Document Status
[**updateDocumentStatusWithUpload**](ManageDocumentStatusApi.md#updateDocumentStatusWithUpload) | **PATCH** /public/v1/documents/{document_id}/status?upload | Update Document Status with Upload


# **revertDocumentToDraft**
> DocumentRevertToDraftResponse revertDocumentToDraft()

Revert your document back to draft to continue editing it.  > 📘 Returning to Draft works for any document status except Removed.  ## After you move your document to the Draft status  - `Signature` and `Initials` fields are cleared. All other fields stay filled in. - Recipients are **not** notified that the document is back in Draft. - You\'ll need to resend the document so that recipients can sign the updated version. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.ManageDocumentStatusApi(configuration);

const body:pd_api.ManageDocumentStatusApiRevertDocumentToDraftRequest = {
  // string | Specify document ID.
  documentId: "iGsFiaV2hEEvQdhr2WAkMk",
};

apiInstance.revertDocumentToDraft(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentId** | [**string**] | Specify document ID. | defaults to undefined


### Return type

**DocumentRevertToDraftResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Success response |  -  |
**423** | Document is locked for editing |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateDocumentStatus**
> void updateDocumentStatus(documentStatusUpdateRequest)

PandaDoc has eight document statuses, but you can manually set your document status to only four:  ### Document statuses  - Completed - `document.completed` - API code `2` - Expired - `document.voided` - code `11` - Paid - `document.paid` - code `10`. **Important**: You can only set it if you have a payment app connected. - Declined - `document.declined` - code `12`  > 🚧 Pass a numeric code for the corresponding document status, for example, `2` for `document.completed`.  Find more details in [\\[Editor 2.0\\] Manually change document status](https://support.pandadoc.com/en/articles/9714842-manually-change-document-status) topic.  | Current Status | To Completed: | To Expired: | To Paid: | To Declined: | |----------------|---------------|-------------|----------|--------------| | Draft          | YES           | NO          | YES      | YES          | | Approved       | NO            | NO          | NO       | NO           | | Sent           | YES           | YES         | NO       | YES          | | Viewed         | YES           | YES         | NO       | YES          | | Completed (Auto) | NO          | NO          | NO       | YES          | | Waithing for payment | NO      | NO          | YES      | YES          | | Paid           | NO            | NO          | NO       | NO           | | Expired        | YES           | NO          | YES      | YES          | | Declined       | YES           | NO          | YES      | NO           |  > ✅ - from `document.voided` to `document.paid` > > ❌ - from `document.paid` to `document.voided` 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.ManageDocumentStatusApi(configuration);

const body:pd_api.ManageDocumentStatusApiUpdateDocumentStatusRequest = {
  // string | Specify document ID.
  documentId: "iGsFiaV2hEEvQdhr2WAkMk",
  // DocumentStatusUpdateRequest | The status to set and an optional note. Pass the numeric status code (`2` completed, `10` paid, `11` voided/expired, `12` declined) and, if needed, whether recipients are notified. 
  documentStatusUpdateRequest: {
    status: 2,
    note: "A private note",
    notifyRecipients: true,
  },
};

apiInstance.updateDocumentStatus(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentStatusUpdateRequest** | **DocumentStatusUpdateRequest**| The status to set and an optional note. Pass the numeric status code (&#x60;2&#x60; completed, &#x60;10&#x60; paid, &#x60;11&#x60; voided/expired, &#x60;12&#x60; declined) and, if needed, whether recipients are notified.  |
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
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**409** | Conflict |  -  |
**423** | Document is locked for editing |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateDocumentStatusWithUpload**
> void updateDocumentStatusWithUpload()

PandaDoc has eight document statuses, but you can manually set your document status to only four:  ### Document statuses  - Completed - `document.completed` - API code `2` - Expired - `document.voided` - code `11` - Paid - `document.paid` - code `10`. **Important**: You can only set it if you have a payment app connected. - Declined - `document.declined` - code `12`  > 🚧 Pass a numeric code for the corresponding document status, for example, `2` for `document.completed`.  Find more details in [\\[Editor 2.0\\] Manually change document status](https://support.pandadoc.com/en/articles/9714842-manually-change-document-status) topic.  | Current Status | To Completed: | To Expired: | To Paid: | To Declined: | |----------------|---------------|-------------|----------|--------------| | Draft          | YES           | NO          | YES      | YES          | | Approved       | NO            | NO          | NO       | NO           | | Sent           | YES           | YES         | NO       | YES          | | Viewed         | YES           | YES         | NO       | YES          | | Completed (Auto) | NO          | NO          | NO       | YES          | | Waithing for payment | NO      | NO          | YES      | YES          | | Paid           | NO            | NO          | NO       | NO           | | Expired        | YES           | NO          | YES      | YES          | | Declined       | YES           | NO          | YES      | NO           |  > ✅ - from `document.voided` to `document.paid` > > ❌ - from `document.paid` to `document.voided` 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.ManageDocumentStatusApi(configuration);

const body:pd_api.ManageDocumentStatusApiUpdateDocumentStatusWithUploadRequest = {
  // string | Specify document ID.
  documentId: "iGsFiaV2hEEvQdhr2WAkMk",
  // HttpFile | Binary attachment file (optional)
  file: { data: Buffer.from(fs.readFileSync('/path/to/file', 'utf-8')), name: '/path/to/file' },
  // DocumentStatusUpdateRequest | JSON as a multipart/form-data string. (optional)
  data: null,
};

apiInstance.updateDocumentStatusWithUpload(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentId** | [**string**] | Specify document ID. | defaults to undefined
 **file** | [**HttpFile**] | Binary attachment file | (optional) defaults to undefined
 **data** | **DocumentStatusUpdateRequest** | JSON as a multipart/form-data string. | (optional) defaults to undefined


### Return type

**void**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**204** | No content |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**409** | Conflict |  -  |
**423** | Document is locked for editing |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

