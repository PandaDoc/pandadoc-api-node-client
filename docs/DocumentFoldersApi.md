# .DocumentFoldersApi

All URIs are relative to *https://api.pandadoc.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createDocumentFolder**](DocumentFoldersApi.md#createDocumentFolder) | **POST** /public/v1/documents/folders | Create Document Folder
[**listDocumentFolders**](DocumentFoldersApi.md#listDocumentFolders) | **GET** /public/v1/documents/folders | List Document Folders
[**moveDocumentToFolder**](DocumentFoldersApi.md#moveDocumentToFolder) | **POST** /public/v1/documents/{document_id}/move-to-folder/{folder_id} | Move Document to Folder
[**updateDocumentFolder**](DocumentFoldersApi.md#updateDocumentFolder) | **PUT** /public/v1/documents/folders/{folder_id} | Update Document Folder


# **createDocumentFolder**
> DocumentsFolderCreateResponse createDocumentFolder(documentsFolderCreateRequest)

Create a new folder to store your documents.  For the full list of folder operations and their limitations, see [Organize Documents and Folders](https://developers.pandadoc.com/docs/organize-folders). 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentFoldersApi(configuration);

const body:pd_api.DocumentFoldersApiCreateDocumentFolderRequest = {
  // DocumentsFolderCreateRequest | The folder to create.
  documentsFolderCreateRequest: {
    name: "A new document folder",
    parentUuid: "Nq8htXxFssmhRxAPSP4SBP",
  },
};

apiInstance.createDocumentFolder(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentsFolderCreateRequest** | **DocumentsFolderCreateRequest**| The folder to create. |


### Return type

**DocumentsFolderCreateResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | The document folder was created. |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listDocumentFolders**
> DocumentsFolderListResponse listDocumentFolders()

Get the list of folders which contain Documents in your account.  > 📘  >  > The root folder is not listed in the response.  For the full list of folder operations and their limitations, see [Organize Documents and Folders](https://developers.pandadoc.com/docs/organize-folders). 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentFoldersApi(configuration);

const body:pd_api.DocumentFoldersApiListDocumentFoldersRequest = {
  // string | The UUID of the folder containing folders. To list the folders located in the root folder, remove this parameter in the request. (optional)
  parentUuid: "Nq8htXxFssmhRxAPSP4SBP",
  // number | Specify how many items to return per page. Default is 50, maximum is 100.  (optional)
  count: 50,
  // number | Specify which page of the dataset to return.  (optional)
  page: 1,
};

apiInstance.listDocumentFolders(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **parentUuid** | [**string**] | The UUID of the folder containing folders. To list the folders located in the root folder, remove this parameter in the request. | (optional) defaults to undefined
 **count** | [**number**] | Specify how many items to return per page. Default is 50, maximum is 100.  | (optional) defaults to 50
 **page** | [**number**] | Specify which page of the dataset to return.  | (optional) defaults to undefined


### Return type

**DocumentsFolderListResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | List of document folders in the requested parent folder. |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **moveDocumentToFolder**
> void moveDocumentToFolder()

This operation allows you to move a document to a folder by specifying the document ID and folder ID.

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentFoldersApi(configuration);

const body:pd_api.DocumentFoldersApiMoveDocumentToFolderRequest = {
  // string | Specify document ID. 
  documentId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // string | Specify folder ID.
  folderId: "ZPeAfcpzr9aiVs5vqUf6jg",
};

apiInstance.moveDocumentToFolder(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentId** | [**string**] | Specify document ID.  | defaults to undefined
 **folderId** | [**string**] | Specify folder ID. | defaults to undefined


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
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**423** | Document is locked for editing |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateDocumentFolder**
> DocumentsFolderUpdateResponse updateDocumentFolder(documentsFolderUpdateRequest)

Rename Documents Folder.  For the full list of folder operations and their limitations, see [Organize Documents and Folders](https://developers.pandadoc.com/docs/organize-folders). 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentFoldersApi(configuration);

const body:pd_api.DocumentFoldersApiUpdateDocumentFolderRequest = {
  // string | The UUID of the folder that you are renaming. 
  folderId: "Nq8htXxFssmhRxAPSP4SBP",
  // DocumentsFolderUpdateRequest | The new folder name.
  documentsFolderUpdateRequest: {
    name: "Another document folder'",
  },
};

apiInstance.updateDocumentFolder(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentsFolderUpdateRequest** | **DocumentsFolderUpdateRequest**| The new folder name. |
 **folderId** | [**string**] | The UUID of the folder that you are renaming.  | defaults to undefined


### Return type

**DocumentsFolderUpdateResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**404** | Not found |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

