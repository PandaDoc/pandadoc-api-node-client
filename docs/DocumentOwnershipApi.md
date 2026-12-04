# .DocumentOwnershipApi

All URIs are relative to *https://api.pandadoc.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**transferAllDocumentsOwnership**](DocumentOwnershipApi.md#transferAllDocumentsOwnership) | **PATCH** /public/v1/documents/ownership | Transfer All Documents Ownership
[**transferDocumentOwnership**](DocumentOwnershipApi.md#transferDocumentOwnership) | **PATCH** /public/v1/documents/{document_id}/ownership | Transfer Document Ownership


# **transferAllDocumentsOwnership**
> void transferAllDocumentsOwnership(documentTransferAllOwnershipRequest)

This method transfers ownership of all documents from one member to another. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentOwnershipApi(configuration);

const body:pd_api.DocumentOwnershipApiTransferAllDocumentsOwnershipRequest = {
  // DocumentTransferAllOwnershipRequest | The bulk ownership transfer to perform: `from_membership_id` and `to_membership_id` identify the current and the new owner. Set `silent` to `true` to skip the ownership-transfer notifications. 
  documentTransferAllOwnershipRequest: {
    fromMembershipId: "Dqsxp4jNnFcS63tJEgLJGN",
    toMembershipId: "radQBiBkU7MBk59NSgaGfd",
    silent: false,
  },
};

apiInstance.transferAllDocumentsOwnership(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentTransferAllOwnershipRequest** | **DocumentTransferAllOwnershipRequest**| The bulk ownership transfer to perform: &#x60;from_membership_id&#x60; and &#x60;to_membership_id&#x60; identify the current and the new owner. Set &#x60;silent&#x60; to &#x60;true&#x60; to skip the ownership-transfer notifications.  |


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
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **transferDocumentOwnership**
> void transferDocumentOwnership(documentTransferOwnershipRequest)

This operation allows transferring the ownership of a document to another user by specifying the document ID and membership ID.

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentOwnershipApi(configuration);

const body:pd_api.DocumentOwnershipApiTransferDocumentOwnershipRequest = {
  // string | Specify document ID. 
  documentId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // DocumentTransferOwnershipRequest | The new owner of the document. Send the `membership_id` of the workspace member who should become the owner; set `silent` to `true` to skip the ownership-transfer notifications. 
  documentTransferOwnershipRequest: {
    membershipId: "radQBiBkU7MBk59NSgaGfd",
    silent: false,
  },
};

apiInstance.transferDocumentOwnership(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentTransferOwnershipRequest** | **DocumentTransferOwnershipRequest**| The new owner of the document. Send the &#x60;membership_id&#x60; of the workspace member who should become the owner; set &#x60;silent&#x60; to &#x60;true&#x60; to skip the ownership-transfer notifications.  |
 **documentId** | [**string**] | Specify document ID.  | defaults to undefined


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

