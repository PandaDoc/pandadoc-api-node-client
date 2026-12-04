# .WorkspacePrivacySettingsApi

All URIs are relative to *https://api.pandadoc.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getWorkspacePrivacySettings**](WorkspacePrivacySettingsApi.md#getWorkspacePrivacySettings) | **GET** /public/beta/privacy-settings/workspaces/{workspace_id} | [Beta] Workspace Privacy Settings Details
[**updateWorkspacePrivacySettings**](WorkspacePrivacySettingsApi.md#updateWorkspacePrivacySettings) | **PATCH** /public/beta/privacy-settings/workspaces/{workspace_id} | [Beta] Update Workspace Privacy Settings


# **getWorkspacePrivacySettings**
> PrivacySettings getWorkspacePrivacySettings()

Returns the privacy settings currently in effect for a workspace in your organization.  You must be an **organization admin**. Organization admin is an organization-wide role and is separate from workspace admin. Workspace admin alone is not enough for this endpoint.  List workspaces with `GET /public/v1/workspaces` when you need workspace ids. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.WorkspacePrivacySettingsApi(configuration);

const body:pd_api.WorkspacePrivacySettingsApiGetWorkspacePrivacySettingsRequest = {
  // string | Workspace id.
  workspaceId: "BhVzRcxH9Z2LgfPPGXFUBa",
};

apiInstance.getWorkspacePrivacySettings(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **workspaceId** | [**string**] | Workspace id. | defaults to undefined


### Return type

**PrivacySettings**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Privacy settings for the workspace. |  -  |
**400** | Bad Request error |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found error |  -  |
**429** | Too many requests error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateWorkspacePrivacySettings**
> PrivacySettings updateWorkspacePrivacySettings(privacySettingsUpdateRequest)

Updates one or more AI privacy settings for a workspace in your organization.  This is a PATCH: include only the fields you want to change. Fields you omit keep their current values. Unknown properties are ignored.  You must be an **organization admin**. Organization admin is an organization-wide role and is separate from workspace admin. Workspace admin alone is not enough for this endpoint.  ## Writable fields  - `ai_features_enabled` - `ai_on_premises_processing_enabled` - `ai_cloud_third_party_enabled` - `ai_third_party_training_enabled`  HIPAA (`hipaa_compliance_enabled`), 21 CFR Part 11 (`cfr11_compliance_enabled`), and `ai_on_premises_training_enabled` are returned on read but cannot be changed through this endpoint.  ## Cascades  - Setting `ai_features_enabled` to `false` also turns off   `ai_on_premises_processing_enabled`, `ai_cloud_third_party_enabled`,   `ai_on_premises_training_enabled`, and `ai_third_party_training_enabled`. - When `hipaa_compliance_enabled` is `true` for the workspace, the same   AI fields are forced off, including values sent in the same request. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.WorkspacePrivacySettingsApi(configuration);

const body:pd_api.WorkspacePrivacySettingsApiUpdateWorkspacePrivacySettingsRequest = {
  // string | Workspace id.
  workspaceId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // PrivacySettingsUpdateRequest | AI privacy settings to change. Omit fields you want to leave unchanged.
  privacySettingsUpdateRequest: {
    aiFeaturesEnabled: false,
    aiOnPremisesProcessingEnabled: true,
    aiCloudThirdPartyEnabled: true,
    aiThirdPartyTrainingEnabled: false,
  },
};

apiInstance.updateWorkspacePrivacySettings(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **privacySettingsUpdateRequest** | **PrivacySettingsUpdateRequest**| AI privacy settings to change. Omit fields you want to leave unchanged. |
 **workspaceId** | [**string**] | Workspace id. | defaults to undefined


### Return type

**PrivacySettings**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Updated privacy settings for the workspace. |  -  |
**400** | Bad Request error |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found error |  -  |
**429** | Too many requests error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

