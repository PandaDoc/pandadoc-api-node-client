# .DeleteDocumentsApi

All URIs are relative to *https://api.pandadoc.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**bulkDeleteDocuments**](DeleteDocumentsApi.md#bulkDeleteDocuments) | **DELETE** /public/v1/documents | Delete documents (bulk)
[**deleteDocument**](DeleteDocumentsApi.md#deleteDocument) | **DELETE** /public/v1/documents/{document_id} | Delete Document


# **bulkDeleteDocuments**
> DocumentsBulkDeleteResponse bulkDeleteDocuments(documentsBulkDeleteRequestItem)

Delete multiple documents in one request by sending a JSON array. Each element must be an object with an `id` field (the document ID, same value as elsewhere in the Documents API).  The caller must have permission to delete each document. Documents must belong to the authenticated workspace.  This batch operation returns **200 OK** with a JSON body containing an `id` array of deleted document IDs. That differs from [Delete Document](#operation/delete-document) (`DELETE /public/v1/documents/{document_id}`), which returns **204 No Content** for a single document. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DeleteDocumentsApi(configuration);

const body:pd_api.DeleteDocumentsApiBulkDeleteDocumentsRequest = {
  // Array<DocumentsBulkDeleteRequestItem> | JSON array of documents to delete. Each element must be an object with an `id` property holding the ID of a document that belongs to the authenticated workspace. 
  documentsBulkDeleteRequestItem: [
    {
      id: "BhVzRcxH9Z2LgfPPGXFUBa",
    },
  ],
};

apiInstance.bulkDeleteDocuments(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentsBulkDeleteRequestItem** | **Array<DocumentsBulkDeleteRequestItem>**| JSON array of documents to delete. Each element must be an object with an &#x60;id&#x60; property holding the ID of a document that belongs to the authenticated workspace.  |


### Return type

**DocumentsBulkDeleteResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK — documents were deleted. Response lists deleted document IDs. |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteDocument**
> void deleteDocument()

Delete a document by ID. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DeleteDocumentsApi(configuration);

const body:pd_api.DeleteDocumentsApiDeleteDocumentRequest = {
  // string | Specify document ID.
  documentId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // boolean | Set to `false` to soft-delete the document (move it to the Trash Bin, where it can be restored) instead of deleting it permanently. Defaults to `true`.  (optional)
  forever: false,
};

apiInstance.deleteDocument(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentId** | [**string**] | Specify document ID. | defaults to undefined
 **forever** | [**boolean**] | Set to &#x60;false&#x60; to soft-delete the document (move it to the Trash Bin, where it can be restored) instead of deleting it permanently. Defaults to &#x60;true&#x60;.  | (optional) defaults to true


### Return type

**void**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**204** | No content |  -  |
**404** | Not found |  -  |
**423** | Document is locked for editing |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

